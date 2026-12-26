import {useEffect,useRef,useState} from 'react'
import {Cpu, CodeXml, Activity, Pause, Play} from 'lucide-react'
import {siArduino,siC,siPython,siReact,siTypescript,siPostgresql,siKotlin,siNodedotjs,siRedis,siAndroid,siGit} from 'simple-icons'

const technologies=[siArduino,siC,siPython,siReact,siTypescript,siPostgresql,siKotlin,siNodedotjs,siRedis,siAndroid,siGit]
export function TechStrip(){
  return <div className="strip">
    {[0,1].map(i=><div key={i} aria-hidden={i===1} className="track">
      {technologies.map(tech=><span key={tech.slug}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={tech.path}/></svg>{tech.title}</span>)}
    </div>)}
  </div>
}

export function MotionControl(){
  const [paused,setPaused]=useState(document.documentElement.dataset.motion==='off')
  return <button className="motion" aria-label={paused?'Play animations':'Pause animations'} onClick={()=>{
    document.documentElement.dataset.motion=paused?'on':'off'
    setPaused(!paused)
    window.dispatchEvent(new Event('motionchange'))
  }}>{paused?<Play size={14}/>:<Pause size={14}/>}</button>
}

// Layered sine waves on a regular sampling grid. Draw fewer points on small screens.
function Field(){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current!, root=canvas.closest('section')!
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let w=0,h=0,frame=0,last=0,phase=0,visible=false,x=0,y=0,dx=0,dy=0
    const stars=Array.from({length:165},(_,i)=>[Math.abs(Math.sin(i*954.16)*754.12)%1,Math.abs(Math.sin(i*89.2)*17.77)%1])
    const draw=()=>{
      const compact=w<=700, rows=compact?20:34, step=compact?5:6
      ctx.clearRect(0,0,w,h)
      const light=document.documentElement.dataset.theme==='light'
      ctx.fillStyle=light?'#1342be':'#86baff'
      stars.forEach(([u,v],i)=>{
        const size=1+(i%4)*.35
        ctx.globalAlpha=.4+.33*Math.sin(phase*2+i)
        ctx.fillRect(u*w+x*size*8,v*h+y*size*8,size,size)
      })
      for(let j=0;j<rows;j++){
        const s=j/rows
        ctx.fillStyle=light?'#3566e8':j%7===0?'#97cfff':'#407cff'
        ctx.globalAlpha=(light?.45:.85)*(.32+.68*Math.sin(s*Math.PI))
        const depth=(s-.5)*2
        const a=phase*.64+depth*1.45
        const size=.8+s*1.35
        for(let i=0;i<w;i+=step){
          const u=i/w
          const swell=Math.sin(9*u+a+x*.7)+.48*Math.cos(14*u-phase*.45+s)
          const lift=Math.cos(5*u+phase*.5)*.045
          const v=.82-.3*u+lift+.12*swell+depth*.08+.08*y
          ctx.fillRect(i+2*Math.sin(s*5+phase),h*v,size,size)
        }
      }
      ctx.globalAlpha=1
    }
    function tick(now:number){
      if(now-last>32){
        phase+=Math.min(65,now-last)*.00062
        last=now
        x+=(dx-x)*.09
        y+=(dy-y)*.09
        root.style.setProperty('--mx',x.toFixed(3))
        root.style.setProperty('--my',y.toFixed(3))
        draw()
      }
      frame=requestAnimationFrame(tick)
    }
    function sync(){
      cancelAnimationFrame(frame)
      const animate=visible&&!document.hidden&&!reduced.matches&&document.documentElement.dataset.motion!=='off'
      root.classList.toggle('sleeping',!animate)
      if(animate)frame=requestAnimationFrame(tick)
      else draw()
    }
    function resize(){
      w=canvas.clientWidth;h=canvas.clientHeight
      const ratio=Math.min(2,devicePixelRatio)
      canvas.width=w*ratio;canvas.height=h*ratio
      ctx!.setTransform(ratio,0,0,ratio,0,0)
      draw()
    }
    function move(event:PointerEvent){
      if(event.pointerType!=='mouse')return
      const box=canvas.getBoundingClientRect()
      dx=(event.clientX-box.left)/w-.5;dy=(event.clientY-box.top)/h-.5
    }
    function reset(){dx=dy=0}
    const size=new ResizeObserver(resize)
    const viewport=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    const theme=new MutationObserver(draw)
    theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
    size.observe(canvas);viewport.observe(canvas)
    reduced.addEventListener('change',sync)
    root.addEventListener('pointermove',move)
    root.addEventListener('pointerleave',reset)
    window.addEventListener('motionchange',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      cancelAnimationFrame(frame);size.disconnect();viewport.disconnect();theme.disconnect()
      reduced.removeEventListener('change',sync)
      root.removeEventListener('pointermove',move)
      root.removeEventListener('pointerleave',reset)
      window.removeEventListener('motionchange',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[])
  return <canvas aria-hidden="true" ref={ref}/>
}

export function Stage(){
  return <>
    <Field/>
    <div className="stage">
      <div className="orbit" aria-hidden="true">
        <div className="dial"><i/><i/><i/></div>
        <div className="dial outer"><i/><i/></div>
        <div className="ticks"/>
      </div>
      <div className="picture"><img src="./vikram-studio.webp" width="1122" height="1402" fetchPriority="high" alt="Vikram R"/></div>
      <div className="satellites" aria-hidden="true">
        <div className="satellite chip"><Cpu/></div>
        <div className="satellite code"><CodeXml/></div>
        <div className="satellite pulse"><Activity/></div>
      </div>
    </div>
  </>
}
