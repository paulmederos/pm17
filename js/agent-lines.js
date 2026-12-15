/* Agent lines: the author reveal.

   An agent-written passage is set in that agent's ink (styles: "agent lines"
   in _sass/components/Post.scss). The "Written by …" label itself is CSS: it
   shows on hover and on keyboard focus with no script at all. This file adds
   two things:

   1. Tap to reveal on touch screens, where there is no hover. Tap the
      passage to show the label, tap it again or anywhere else to dismiss.
   2. Placement. The label sits beside the pointer or the tap, so it is in
      view even in a passage that runs longer than the screen.

   The label is an absolutely placed pseudo-element, so none of this moves
   the text. */
(function () {
  var lines = document.querySelectorAll('.agent-line[data-author]');
  if (!lines.length) return;

  var open = null;       // the passage whose label a tap is holding open
  var HALF_LABEL = 90;   // px; keeps the centered label inside the column

  function place(line, event) {
    var box = line.getBoundingClientRect();
    var x = event.clientX - box.left;
    if (box.width > HALF_LABEL * 2) {
      x = Math.max(HALF_LABEL, Math.min(box.width - HALF_LABEL, x));
    } else {
      x = box.width / 2;
    }
    line.style.setProperty('--ink-x', x + 'px');
    line.style.setProperty('--ink-y', (event.clientY - box.top) + 'px');
    line.classList.add('is-placed');
  }

  function close() {
    if (!open) return;
    open.classList.remove('is-revealed');
    open = null;
  }

  Array.prototype.forEach.call(lines, function (line) {
    var lastPointer = 'mouse';

    function follow(event) {
      if (event.pointerType === 'mouse') place(line, event);
    }

    line.addEventListener('pointerenter', follow);
    line.addEventListener('pointermove', follow);

    line.addEventListener('pointerdown', function (event) {
      lastPointer = event.pointerType || 'mouse';
    });

    /* Listening on the passage itself (not on the document) is what makes
       iOS Safari send click events for a plain block of text. */
    line.addEventListener('click', function (event) {
      if (lastPointer === 'mouse') return;                 // hover covers it
      if (event.target.closest && event.target.closest('a')) return;
      var selection = window.getSelection ? String(window.getSelection()) : '';
      if (selection) return;                               // selecting text

      var wasOpen = (line === open);
      close();
      if (!wasOpen) {
        place(line, event);
        line.classList.add('is-revealed');
        open = line;
      }
    });
  });

  document.addEventListener('pointerdown', function (event) {
    if (open && !open.contains(event.target)) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') close();
  });
})();
