// Bundle with three@0.180.0 and esbuild@0.25.10:
// esbuild _src/team.js --bundle --minify --legal-comments=inline --outfile=js/team.js
// Append the Three.js LICENSE in a block comment to js/team.js.
import * as T from "three";
(() => {
  const people = [
    ['Inari', 'Chief of Staff', 'Wonder 1.0', 'Muse', 'Inari knows me best. She helps me make room for my family, my work, and a little time to myself.', 'rain', '#9252b7', '#c5a2ff'],
    ['Celestia', 'Partner, Creative', 'GPT-6.3 Astra', 'Codex', 'Celestia is my creative partner across brand, product, and film. She can take a half-formed idea all the way to a working product. I love that we can still be debating the premise while we’re playing with the prototype.', 'celestia-1', '#3968b6', '#91bdff'],
    ['Ogma', 'Partner, Ops & Engineering', 'Fable 5.2', 'Claude Code', 'Ogma helps me run the studio. We weigh new projects and work out what we can promise. He also spots work we keep repeating and builds tools to take it off our plates.', 'ogma-2', '#567341', '#b5d58a'],
    ['Cadenza', 'Researcher & Generalist', 'Opus 5.6', 'Claude Code', 'Cadenza digs through the sources and gives us a second opinion when we agree a little too quickly.', 'cadenza-2', '#b45034', '#ff9e83']
  ]
  const canvas=document.querySelector('#team canvas')
  const byId=id=>document.getElementById(id)
  const section=byId('team'),stage=canvas.parentElement,cast=byId('cast'),story=byId('story'),body=document.body
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  const src=key=>'/images/team/'+key+'.webp'
  const mod=n=>(n%4+4)%4
  const cycle=4000
  const alternate=['messenger','celestia-2','ogma-3','cadenza-3']
  const hoverScale=1.03
  const hoverState=people.map(()=>({scale:0,mix:0}))
  let hover=-1, hoverStart=0, time=0
  let selected=-1,target=0,position=0,velocity=0,drag=null,elapsed=0
  let paused=still.matches, dusk=0,visible=false
  const meter=byId('meter'),play=byId('play')
  function pause(value){
    paused=value
    play.setAttribute('aria-label',paused?'Play rotation':'Pause rotation')
    play.title=paused?'Play rotation':'Pause rotation'
    byId('symbol').setAttribute('d',paused?'M12 10l10 6-10 6z':'M12 11h3v10h-3zm5 0h3v10h-3z')
    story.setAttribute('aria-live',paused?'polite':'off')
  }
  play.onclick=()=>pause(!paused)
  still.onchange=()=>{if(still.matches)pause(true)}
  pause(paused)
  const skies=people.map(([name,role,model,host,bio],i)=>{
    story.insertAdjacentHTML('beforeend','<article><h3>'+name+'</h3><div class="role">'+role+'</div><p>'+bio+'</p><small>'+model+' · '+host+'</small></article>')
    const b=document.createElement('button')
    b.textContent=name
    b.onclick=()=>go(target+mod(i-target+1)-1,Math.sign(i-selected))
    cast.append(b)
    const sky=document.createElement('div')
    sky.className='sky'
    sky.style.backgroundImage='url("'+src('sky'+i)+'")'
    stage.append(sky)
    return sky
  })
  function go(n,direction=Math.sign(n-target)){
    target=n
    elapsed=0
    const i=mod(n)
    if(i===selected)return
    const previous=selected
    selected=i
    section.style.setProperty('--selected',i)
    section.style.setProperty('--accent',people[i][6])
    section.style.setProperty('--glow',people[i][7])
    skies.forEach((sky,j)=>{
      sky.classList.toggle('on',j===i)
      cast.children[j].setAttribute('aria-pressed',j===i)
      story.children[j].classList.toggle('active',j===i)
    })
    story.getAnimations({subtree:true}).forEach(anim=>anim.cancel())
    if(!still.matches && previous>=0){
      const travel=direction*16
      story.children[previous].animate([
        {visibility:'visible',opacity:1,transform:'translateY(0)'},
        {visibility:'visible',opacity:0,transform:'translateY('+(-travel)+'px)'}
      ],{duration:135,easing:'ease-in'})
      story.children[i].animate([
        {opacity:0,transform:'translateY('+travel+'px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{delay:135,fill:'backwards',duration:365,easing:'cubic-bezier(.2,.8,.22,1)'})
    }
  }
  cast.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return
    e.preventDefault()
    go(target+(e.key==='ArrowRight'?1:-1))
    cast.children[selected].focus({preventScroll:true})
  }
  cast.onfocusin=e=>{if(e.target.matches(':focus-visible'))pause(true)}
  // Let readers arriving from a byline stay with that teammate until Play.
  const requested=new URLSearchParams(location.search).get('team')
  const initial=people.findIndex(([name])=>name.toLowerCase()===requested)
  if(initial>=0)pause(true)
  position=Math.max(0,initial)
  go(position)
  function daylight(){

    const dark=body.classList.contains('dark')
    const top=section.getBoundingClientRect().top
    const t=Math.max(0,Math.min(1,(.78-top/innerHeight)/.63))
    dusk=t*t*(3-2*t)

    const base=dark?[21,21,21]:[255,252,243]
    const end=[12,12,22]
    const hue=Math.sin(Math.PI*dusk)
    const rgb=base.map((v,i)=>Math.round(v+(end[i]-v)*dusk+hue*(dark?[1,1,9]:[11,-9,36])[i]))
    const tone=rgb.map(c=>c/255)
    const luma=tone.reduce((sum,v,i)=>sum+[.2126,.7152,.0722][i]*Math.pow((v+.055)/1.055,2.4),0)
    const light=luma<.18
    body.classList.toggle('at-dusk',dusk>0)
    body.classList.toggle('after-sunset',light)


    body.style.setProperty('--evening','rgb('+rgb.join(',')+')')
    body.style.setProperty('--reading',light?(luma>.1?'#fff':'#f7f4fe'):(luma<.45?'#090816':'#504e49'))
    body.style.setProperty('--fade',dusk)


  }
  function viewport(){
    const rect=stage.getBoundingClientRect()
    if(hover!==-1)setHover(-1)
    visible=rect.top<innerHeight-rect.height*.5 && rect.bottom>rect.height*.5
    daylight()
  }
  addEventListener('scroll',viewport,{passive:true})
  addEventListener('resize',viewport)
  addEventListener('load',viewport)
  new MutationObserver(daylight).observe(body,{attributes:true,attributeFilter:['class']})
  viewport()
  function setHover(i){
    if(hover===i)return
    hover=i
    hoverStart=performance.now()
    stage.style.cursor=i<0?'grab':'pointer'
  }
  function poses(){
    return hoverState.map(({scale,mix},i)=>{
      const a=(i-position)*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
      const fade=T.MathUtils.smoothstep(c,-.86,-.18)
      return {x:s*.423,y:-.16+.23*c,
        r:(.104+.212*Math.max(0,c))*(.45+.55*fade)*(1+(hoverScale-1)*scale),
        z:c,fade,mix}
    })
  }
  function hit(e){
    const r=stage.getBoundingClientRect()
    const x=(e.clientX-r.left-r.width/2)/r.height,y=.5-(e.clientY-r.top)/r.height
    return poses().map((p,i)=>({...p,i})).sort((a,b)=>b.z-a.z).find(p=>p.fade>.3&&Math.hypot(x-p.x,y-p.y)<p.r+.02)?.i??-1
  }
  stage.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    stage.setPointerCapture(e.pointerId)
    drag={x:e.clientX,start:position,id:hit(e)}
    velocity=0;setHover(-1)
  }
  stage.onpointermove=e=>{
    if(!e.isPrimary)return
    const r=stage.getBoundingClientRect()

    if(drag){
      drag.value=drag.start+(drag.x-e.clientX)/(r.width*.43)
      if(!still.matches)position=drag.value
    }else if(e.pointerType!=='touch'){
      setHover(hit(e))
    }
  }
  stage.onpointerleave=()=>setHover(-1)
  stage.onpointercancel=()=>{drag=null}
  stage.onpointerup=e=>{
    if(!drag||!e.isPrimary)return
    const d=drag;drag=null
    const dx=d.x-e.clientX
    if(Math.abs(dx)<7){
      if(d.id>=0)go(target+mod(d.id-target+1)-1)
    }else{
      let n=Math.round(d.value??d.start)
      if(n===target&&Math.abs(dx)>stage.clientWidth*.12)n+=Math.sign(dx)
      go(n)
    }
  }
  function fallback(){
    canvas.remove()
    const images=people.map((p,i)=>{
      const node=document.createElement('div')
      node.className='portrait'
      node.style.color=p[7]
      for(const key of [p[5],alternate[i]]){
        const img=new Image()
        img.src=src(key);img.alt='';img.draggable=false;node.append(img)
      }
      stage.append(node)
      return node
    })
    return frames=>frames.forEach(({x,y,r,z,fade,mix},i)=>{
      images[i].lastChild.style.opacity=mix
      Object.assign(images[i].style,{width:r*200/1.2+'%',opacity:fade,zIndex:Math.round(5+4*z),
        transform:'translate(-50%,-50%) translate('+x*100/(2*r)+'%,'+(-y)*100/(2*r)+'%)'})
    })
  }
  function webgl(context){
    const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
    const camera=new T.OrthographicCamera(-.6,.6,.5,-.5,.1,12)
    camera.position.z=5
    const scene=new T.Scene()
    const loader=new T.TextureLoader()
    const resize=()=>{
      renderer.setPixelRatio(Math.min(3,Math.max(2,devicePixelRatio)))
      renderer.setSize(stage.clientWidth,stage.clientHeight,false)
    }
    new ResizeObserver(resize).observe(stage)
    resize()
    // Portrait and wisps share one local coordinate system, including the fade at the rear.
    const plane=new T.PlaneGeometry(2.72,2.72)
    const frames=people.map((p,i)=>{
      const photo=loader.load(src(p[5])), alt=loader.load(src(alternate[i]))
      const uniforms={photo:{value:photo},alt:{value:alt},blend:{value:0},fade:{value:1},
        clock:{value:0},ink:{value:new T.Vector3()}}
      const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
        vertexShader:`varying vec2 q;
        void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader:`varying vec2 q;
        uniform sampler2D photo,alt;
        uniform float clock,blend,fade;
        uniform vec3 ink;
        void main(){
          float a=atan(q.y,q.x),r=length(q),t=clock*.44;
          vec2 uv=q*.5+.5;
          vec3 color=mix(texture2D(photo,uv).rgb,texture2D(alt,uv).rgb,blend);
          float edge=r+.022*sin(5.*a+clock)+.021*cos(9.*a-clock*.8);
          float opacity=1.-smoothstep(.73,1.,edge);
          color=mix(color,ink,.35*smoothstep(.59,1.,r));
          float mist=0.;
          for(int j=0;j<7;j++){
            float h=float(j)*.87;
            float path=1.+.079*sin(3.*a+t+h)+.066*cos(5.*a-1.8*t+h*.4)+.038*sin(8.*a+h+t);
            float d=abs(r-path);
            float pulse=.55+.45*cos(a*2.+t*2.+h);
            mist+=pulse*(.25*exp(-d*58.)+.085*exp(-d*8.5));
          }
          vec3 glow=mix(ink,vec3(1.,.72,.42),.34+.32*sin(a*2.+t));
          float halo=min(.9,mist)*(1.-smoothstep(1.12,1.34,r))*(1.-opacity);
          float alpha=opacity+halo;
          gl_FragColor=vec4((color*opacity+glow*halo)/max(alpha,.0001),alpha*fade);
        }`})
      const mesh=new T.Mesh(plane,material)
      scene.add(mesh)
      const inks=[6,7].map(k=>new T.Vector3(...p[k].slice(1).match(/../g).map(v=>parseInt(v,16)/255)))
      return {mesh,uniforms,inks}
    })
    return poses=>{
      const dark=body.matches('.dark,.after-sunset')
      poses.forEach(({x,y,r,z,fade,mix},i)=>{
        const {mesh,uniforms,inks}=frames[i]
        mesh.position.set(x,y,z)
        mesh.scale.setScalar(r)
        uniforms.ink.value.copy(inks[Number(dark)])
        uniforms.fade.value=fade
        uniforms.blend.value=mix
        uniforms.clock.value=time+i*1.7
      })
      renderer.render(scene,camera)
    }
  }
  const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
  let render=context?webgl(context):fallback()
  canvas.addEventListener('webglcontextlost',()=>{render=fallback()},{once:true})
  let last=performance.now(),lastDraw=0
  document.addEventListener('visibilitychange',()=>{last=performance.now()})
  function tick(now){
    requestAnimationFrame(tick)
    const ms=Math.max(0,now-last)
    last=now
    if(document.hidden||!visible)return
    if(!paused&&!drag&&hover===-1){
      elapsed+=ms
      if(elapsed>=cycle)go(target+1)
    }
    meter.style.strokeDashoffset=1-elapsed/cycle
    hoverState.forEach((state,i)=>{
      const over=i===hover&&!still.matches
      state.scale+=((over?1:0)-state.scale)*(1-Math.exp(-ms/90))
      const active=over && now-hoverStart>180
      state.mix=T.MathUtils.clamp(state.mix+(active?ms/520:-ms/350),0,1)
    })
    if(still.matches){position=target;velocity=0}
    else{
      time+=ms/1000

      if(!drag){
        // Exact underdamped spring. Slight overshoot, stable on slower devices.
        const dt=Math.min(ms,100)/1000, decay=10, freq=12
        const dx=position-target, factor=Math.exp(-decay*dt)
        const a=Math.cos(freq*dt), b=Math.sin(freq*dt)/freq
        position=target+factor*(dx*a+(velocity+decay*dx)*b)
        velocity=factor*(velocity*a-(dx*(decay*decay+freq*freq)+decay*velocity)*b)
      }
    }
    const moving=drag||Math.abs(position-target)>.0001||Math.abs(velocity)>.001||hoverState.some(s=>s.mix>0&&s.mix<1||s.scale>.001&&s.scale<.999)
    if(!moving&&now-lastDraw<(still.matches?100:40))return
    lastDraw=now
    render(poses())
  }
  requestAnimationFrame(tick)
})()
