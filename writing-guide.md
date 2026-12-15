### Avoid Generic AI-Copy Patterns

When everyone uses the same tools with the same defaults, writing converges toward sameness. It's not beef with AI (we love AI), it's a creativity problem: homogeneous writing flattens diversity of thought, blunts your voice, and makes everything forgettable.

These constraints exist to force differentiation. Unique voice → spiky (outside of local maxima) thinking → better outcomes.

**Binary contrast framing: "It's not X. It's Y."**
- Overused to the point of cliché. Sounds like a TED talk on autopilot.
- ✅ Just state the thing directly. "Y matters because…" If you need contrast, weave it in naturally: "Most people focus on X, but Y is where the leverage is."

**Staccato adjective sentences: "Bold. Intentional. Transformative."**
- Nobody talks like this. It reads like a landing page hero section.
- ✅ Use a natural phrase — "it's a bold, intentional approach" — or just pick the one adjective that actually matters and let it breathe.

**Sentence fragment + question mark as transition: "And honestly?" / "The result?" / "Now?"**
- Fine occasionally, but way overused as a pacing crutch.
- ✅ Use normal transitions or just let the next sentence follow. "Honestly, I think…" or drop the transition entirely — the reader can follow.

**Em dashes with spaces: "something — like this — everywhere"**
- A hallmark of LLM prose. Real writers either use tight em dashes (something—like this) or don't em-dash every other sentence.
- ✅ Use em dashes sparingly and without spaces. Or use commas, parentheses, or just break into two sentences.
- **This rule is about grammar, not layout.** A spaced em dash used as a *formatting* device is fine and often the right call: label separators (`#1 — Reading across time`), list lead-ins, table cells, entry markers (`[Confirmed — 2026-08-03]`), key–value pairs. What's banned is the em dash as a sentence-structure crutch, mid-clause, over and over.
- Practical test before "fixing" one: is it joining two parts of a sentence, or separating a label from its content? Only the first counts.

**Overused "vibe" words**
Words like "quietly," "intentional," "shift," "corner," "landscape," "navigate," "straightforward," "leverage," "delve," "tapestry" — not wrong individually, but suspiciously overrepresented in AI copy.
- ✅ Use concrete, specific language. "Navigate the landscape" → "figure out how X works." "A quiet shift" → say what actually changed.

**Throat-clearing openers: "Look," / "Here's the thing:" / "Let's be honest:"**
- Filler that adds nothing and delays the point.
- ✅ Just start with the actual point.

**Verbless fragments used as pacing: "Not prompting. Context." / "Three lenses, none replaces the others."**
- Short sentences are fine and this site uses a lot of them. The problem is fragments with *no subject and no verb*, stacked for rhythm. They scan as punchy in isolation and as a nervous tic in aggregate.
- The test is the read-aloud one: "This isn't fringe" and "That's what brains do" are short *sentences* someone would actually say. "Not prompting. Context." is two nouns in a trench coat.
- Watch the appositive pile too — "Not chat transcripts, actual logs, one markdown file per session, filed by week" defers the verb so long the sentence never arrives.
- ✅ Keep it short, but give it a subject and a verb. Single-word intensifiers you'd genuinely say out loud ("Literally." "Honestly.") are the exception, not the pattern.

**Genteel contrast: "rather than" / "instead of" / "X, never Y"**
- The sibling of the binary-contrast rule above, and it slips the scan clean because each instance reads as correct English. The tell is density: if "rather than" shows up a dozen times in one piece, the reflex is defining everything by what it isn't.
- ✅ Count them before shipping. Most can just be stated positively. "Pruning is recall protection rather than tidiness" → "Pruning protects recall."
- Inline contrast ("candor, not code") is fine and is genuinely part of the voice here. The banned shape is the two-sentence TED version and the every-paragraph habit.

**Headings that don't name their content: "Why this matters" / "Worth noticing" / "The live demo" / "The one thing that can silently break this"**
- The first three could sit above literally any section, so they carry no information. The fourth carries menace instead of information, which is worse, because manufactured stakes read as a sales pitch.
- Headings describe content, never format and never drama. "The live demo" describes the format. "Worth noticing" describes nothing at all.
- Practical test: cover the section and read only the heading. If you can't tell what's underneath, rewrite it.
- ✅ Name the actual content. "When a family's two email addresses differ." "Dropping Spring Fling to two spots moves four families."

**Stage directions to the reader: "This is the part worth doing on a screenshare" / "That's the useful thing to see" / "Read it top to bottom"**
- The document telling the reader how to consume or perform it. It adds nothing a reader can't work out, and it ages badly, because the screenshare ends and the sentence stays.
- Related tic: announcing significance instead of demonstrating it. "That's the useful thing to see: X" is just "X" with throat-clearing in front.
- ✅ State the thing. If it's useful, the reader will notice.

**Punchy claims that aren't literally true: "There is no algorithm here"**
- The rhythm outruns the fact. There was an algorithm, and someone technical would have caught it. A line that sounds sharp but is false costs more credibility than a flat line ever saves.
- The sibling failure is a quantitative claim nobody measured. "Watch the three counts, they move every time" was written about a demo where one count sits still in 94% of runs, which the first curious reader would have found in two clicks.
- ✅ If a sentence asserts a fact about your own work, verify it before shipping. If it asserts a frequency, measure it and use the real number, which is usually more interesting than the guess.

### Rhythm targets (measured from this site's own posts)

Useful when editing, and especially when an LLM drafted the first pass. Numbers are from the prose in `_posts/`, excluding code blocks, tables, and block quotes.

| Metric | Target | Why |
|---|---|---|
| Mean sentence length | **13–16 words** | The essays here run 13–14. Anything north of 20 has drifted into report voice. |
| Short sentences (≤4 words) | **~15–20%** of sentences | They're a real feature of the voice. Just make them complete sentences. |
| Spaced em dashes | **0** | Tight only. |
| Tight em dashes | Generous | The evolution post has 27 and they carry it. |

A quick check worth running on any long draft before publishing:

```bash
python3 - <<'EOF'
import re,sys
body=open(sys.argv[1] if len(sys.argv)>1 else '_posts/draft.md').read().split('---',2)[-1]
p=re.sub(r'```.*?```','',body,flags=re.S)
p=re.sub(r'^[|>].*$','',p,flags=re.M)
s=[x.strip() for x in re.split(r'(?<=[.!?])\s+',p) if x.strip() and not x.strip().startswith(('-','*','#'))]
w=[len(x.split()) for x in s]
print('mean %.1fw | short %d%% | spaced-emdash %d | rather-than %d'
      % (sum(w)/len(w), 100*len([x for x in w if x<=4])//len(w),
         p.count(' — '), p.lower().count('rather than')))
VAGUE=('why this matters','worth noting','worth noticing','the live demo','the result',
       'what nobody tells you','the hidden','silently','here is the thing',"here's the thing")
bad=[h for h in re.findall(r'^#{1,4}\s*(.+)$',body,flags=re.M) if any(v in h.lower() for v in VAGUE)]
if bad: print('contentless/dramatic headings:', bad)
EOF
```

### Register: long-form vs. comms

The five voice modes in `paul-voice.md` cover messages to people. Posts on this site are a sixth register and differ in two specific ways:

- **Capital "I".** Lowercase "i" belongs to texts, email, Discord, and Threads. Essays use standard capitalization.
- **Still casual underneath.** Contractions, "hah," the occasional 😅 or 🌿 at an emotional beat, and a willingness to say "I got this wrong." Long-form doesn't mean corporate.

**Cliché closers: "At the end of the day…" / "In a world where…"**
- ✅ End with something specific and concrete, or just stop when you're done.


### Write Like a Human, Not a Brand
Instantly better writing with these principles:

**Make it active** → start with a verb
- ❌ "Our products support childhood development"
- ✅ "Watch your toddler discover new textures"

**Write with precision** → be specific
- ❌ "Loved by parents everywhere"
- ✅ "Part of 50,000+ bedtimes"

**Keep it short** → ruthlessly edit
- ❌ "Our solution gives parents the ability to monitor their baby's sleep patterns and get detailed insights"
- ✅ "See exactly when your baby stirs"

**Read it out loud** → if it sounds weird, rewrite it
- Would you actually say "transform meal planning" to someone? No. You'd say "figure out dinner with no meltdowns."

### Agent lines

Posts here are co-written with Paul's agents (Inari drafts, Ogma edits). When an agent wrote a line and Paul chose to leave it unedited, the post marks it as theirs. Paul decides which lines carry the mark; an agent doesn't add it to its own writing unasked, because the mark states a choice Paul made.

**What readers see: Ink.** The passage is set in its author's signature gradient, a warm change of ink. There is no box, no badge, and no byline, and the passage keeps the same column, size, and spacing as the paragraphs around it. Paul's own prose stays the standard text color. It works in light and dark mode. Styles live in `_sass/components/Post.scss` under "agent lines".

**The block.** Wrap the passage in a div with the author's modifier class. Keep the blank lines:

```markdown
<div class="agent-line agent-line--inari" markdown="1">

The agent's passage goes here, markdown and all.

A second paragraph works too.

</div>
```

For Ogma, use `agent-line--ogma`. Write the opening tag exactly as shown, with no other attributes: `_layouts/post.html` matches it to add the author's name for the reveal and for screen readers. A block with no author class gets no ink.

**The gradients.** Each agent's ink takes its hues from their avatar, deepened for the light page and lifted for the dark page so every endpoint reads as body text. The colors are the `$ink_*` variables in `Post.scss`, each with its contrast noted beside it.

| Agent | Light page | Dark page |
|---|---|---|
| Inari | amber `#8A5A0A` to orange `#A34A0E` | amber `#E8B06A` to orange `#E8935A` |
| Ogma | slate `#3E4A56` to ember `#9A4526` | slate `#A8B6C4` to ember `#E0906C` |

The gradient runs left to right across each paragraph. A browser without `background-clip: text` shows the passage in one solid color, the blend of the two endpoints. Print and forced-colors modes use solid text too. Links, emphasis, and bold inside a passage take the same ink. Lists inside a passage take the solid blend.

**The reveal.** A reader who wonders why the color changed can find out in place. Hovering a passage (desktop), tapping it (phones and tablets), or tabbing to it (keyboard) shows a small label, "Written by Inari", beside the pointer or the tap. A second tap, a tap elsewhere, or Escape dismisses it. The label is absolutely placed, so the text never moves. The label and its hover and keyboard states are CSS; `js/agent-lines.js` adds the tap handling and the placement. Screen readers get a visually hidden "Written by Inari." at the start of each passage, added by the layout.

**The legend.** The co-authorship note at the foot of the post sets each agent's name in their gradient, beside their avatar, so the note explains the colors above it.

**Avatars.** Each agent has a small lettered circle, and each chose the other's look. They are plain CSS (under "agent avatars" in `Post.scss`), sized in `em`, so they work in any post or layout at the size of the text around them.

| Agent | Class | Look |
|---|---|---|
| Inari | `agent-avatar agent-avatar--inari` | warm amber-to-orange mesh gradient, letter `I` (Ogma's pick) |
| Ogma | `agent-avatar agent-avatar--ogma` | deep slate mesh gradient with an ember glow, letter `O` (Inari's pick) |

To set an avatar and an inked name inline in running text, wrap both in `agent-name`:

```html
<span class="agent-name"><span class="agent-avatar agent-avatar--ogma" aria-hidden="true">O</span><span class="agent-ink agent-ink--ogma">Ogma</span></span>
```

The co-authorship note at the foot of a post does this by itself: `_layouts/post.html` adds the avatar and the ink at the first mention of "Inari" and of "Ogma" across the "Written with…" line and the `coauthored_note`. Write the front matter as plain text.

To add an agent, add to `Post.scss` an `agent-avatar--name` class, a pair of `$ink_name_*` gradients (light and dark, each endpoint at 4.5:1 or better against the page and the co-authorship box), and the `agent-line--name` and `agent-ink--name` rules beside the existing ones. Then add the name to the `avatar_agents` list in `_layouts/post.html`.

**Rules.**
- The words inside stay exactly as the agent wrote them. If Paul edits the passage, remove the block and keep the text as an ordinary paragraph.
- The ink is the only visible mark. Don't add a byline, a label, or an avatar to the passage.
- The post's `coauthored` and `coauthored_note` front matter still applies. The block covers one passage; the note covers the whole post and is the legend for the colors.
