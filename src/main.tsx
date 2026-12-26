import {useEffect, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown, ArrowUpRight, ArrowUp, Sun, Moon, Download, Github, Linkedin, Mail, Menu, X, Copy, Check, Cpu, Code2, CircuitBoard, Wrench} from 'lucide-react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {DoorStep, Lab} from './Projects'
import './style.css'

gsap.registerPlugin(ScrollTrigger)
const sections = ['Home','Projects','About','Experience','Contact']
const email='vik2007rajasekar@gmail.com'
const socials=[
  {name:'GitHub',icon:Github,url:'https://github.com/VikramR2007'},
  {name:'LinkedIn',icon:Linkedin,url:'https://www.linkedin.com/in/vikram-r-59b18332a/'},
  {name:'Email',icon:Mail,url:'mailto:'+email}
]
const skills=[
  {name:'Embedded systems',icon:Cpu,tools:'Arduino, 8051, Embedded C, sensors and servo motors'},
  {name:'Circuit design',icon:CircuitBoard,tools:'Proteus, LTspice, ANSYS HFSS and Vivado'},
  {name:'Programming & tools',icon:Wrench,tools:'C, Python, MATLAB and Keil µVision'},
  {name:'DoorStep TN stack',icon:Code2,tools:'React, TypeScript, Express, PostgreSQL, Redis and Kotlin'}
]
function Socials(){
  return <div className="socials flex items-center">{socials.map(({icon:Icon,name,url})=>
    <a href={url} key={name} aria-label={name} title={name}><Icon size={21}/></a>)}</div>
}
function Resume(){
  return <a className="btn secondary" href="./Vikram-R-Resume.pdf" download>Résumé <Download size={17}/></a>
}
function Nav(){
  const [light,setLight]=useState(document.documentElement.dataset.theme==='light')
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('Home')
  const [top,setTop]=useState(true)
  useEffect(()=>{
    const scroll=()=>{
      setTop(scrollY<20)
      const current=sections.filter(s=>document.getElementById(s.toLowerCase())!.getBoundingClientRect().top<innerHeight*.38)
      setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-3?'Contact':current.at(-1)||'Home')
    }
    scroll()
    window.addEventListener('scroll',scroll)
    return ()=>window.removeEventListener('scroll',scroll)
  },[])
  function toggle(){
    const theme=light?'dark':'light'
    document.documentElement.dataset.theme=theme
    try{localStorage.setItem('vr-theme',theme)}catch{}
    setLight(!light)
  }
  return <header className={top&&!open?'':'solid'} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <div className="wrap flex items-center justify-between">
      <a className="brand" href="#home" aria-label="Vikram R home" onClick={()=>setOpen(false)}><img src="./vr.svg" alt=""/></a>
      <nav id="navigation" className={open?'opened':''}>{sections.map(s=><a key={s} href={'#'+s.toLowerCase()} aria-current={active===s?'location':undefined} onClick={()=>setOpen(false)}>{s}</a>)}</nav>
      <div className="flex items-center gap-5">
        <button className="theme" onClick={toggle} aria-label={light?'Use dark theme':'Use light theme'}>{light?<Moon/>:<Sun/>}</button>
        <a className="talk" href="#contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={17}/></a>
        <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}
function Signal(){
  const wave=(phase:number)=>Array.from({length:501},(_,i)=>{
    const t=i/500
    const amplitude= (Math.sin(t*Math.PI)**2)*(55+28*Math.cos(19*t))
    return (i?'L':'M')+i*1.4+' '+(100-amplitude*Math.sin(36*t+phase)).toFixed(2)
  }).join(' ')
  return <svg className="signal" viewBox="0 0 700 200" aria-hidden="true">
    <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" opacity=".22"/></pattern></defs>
    <rect width="700" height="200" fill="url(#grid)"/>
    <path d="M0 100H700" stroke="currentColor" opacity=".4" strokeDasharray="4 6"/>
    {Array.from({length:12},(_,i)=><path key={i} d={wave(i*.16)} stroke="currentColor" strokeWidth={i===0?2:1} opacity={i===0?1:.26} fill="none"/>)}
    <circle r="4" fill="currentColor"><animateMotion dur="6s" repeatCount="indefinite" path={wave(0)}/></circle>
  </svg>
}
function Hero(){
  return <section id="home">
    <div className="picture"><img src="./vikram-2600.webp" srcSet="./vikram-1200.webp 1200w, ./vikram-2600.webp 2600w" sizes="(max-width: 680px) 165vw, 110vw" fetchPriority="high" alt="Vikram R in front of a mountain landscape"/></div>
    <div className="wrap hero">
      <div className="intro">
        <div className="eyebrow flex items-center gap-3"><span className="led"/>Electronics &amp; Communication</div>
        <h1>Vikram R<span>.</span></h1>
        <p className="tagline">From circuits to <em>software.</em></p>
        <p className="lead">I’m an engineering student at Kumaraguru College of Technology, building embedded systems and full‑stack applications.</p>
        <div className="actions flex items-center gap-4"><a className="btn primary" href="#projects">View projects <ArrowDown size={18}/></a><Resume/></div>
        <Socials/>
      </div>
      <a href="#projects" className="scroll micro"><span/> Scroll to explore</a>
    </div>
    <Signal/>
  </section>
}
function Title({index,label,children}:{index:string,label:string,children:string}){
  return <div className="title reveal"><div className="micro"><span>{index}</span> / {label}</div><h2>{children}<span>.</span></h2></div>
}
function Contact(){
  const [status,setStatus]=useState('')
  async function copy(){
    try{await navigator.clipboard.writeText(email);setStatus('Copied')}
    catch{setStatus('Select the address to copy it')}
    window.setTimeout(()=>setStatus(''),3000)
  }
  return <footer id="contact">
    <div className="wrap">
      <Title index="04" label="Contact">Let’s build something</Title>
      <div className="email flex items-center gap-3"><a href={'mailto:'+email}>{email} <ArrowUpRight/></a><button onClick={copy} aria-label="Copy email address">{status==='Copied'?<Check/>:<Copy/>}</button></div>
      <div className="feedback" role="status">{status}</div>
      <div className="flex items-center gap-7"><Socials/><Resume/></div>
      <div className="end flex justify-between items-center"><span>© {new Date().getFullYear()} Vikram R</span><a href="#home">Back to top <ArrowUp size={16}/></a></div>
    </div>
  </footer>
}
function App(){
  useEffect(()=>{
    const mm=gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.from('.intro > *',{y:14,opacity:0,stagger:.06,duration:.65,ease:'power2.out',clearProps:'all'})
      gsap.from('.brand img',{scale:.8,opacity:0,duration:.6})
      document.querySelectorAll('.reveal').forEach(el=>{
        gsap.from(el,{y:24,opacity:0,duration:.55,clearProps:'all',scrollTrigger:{trigger:el,start:'top 98%',once:true}})
      })
    })
    return ()=>mm.revert()
  },[])
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Nav/>
    <main>
      <Hero/>
      <section id="projects" className="wrap block-section">
        <Title index="01" label="Projects">Selected work</Title>
        <DoorStep/>
        <Lab/>
      </section>
      <section id="about" className="wash"><div className="wrap block-section split">
        <div>
          <Title index="02" label="About me">Behind the work</Title>
          <p className="bio">How does a change in light turn into a moving solar panel? That’s the part of engineering I enjoy most — connecting a physical signal to a decision in code.</p>
          <p className="bio">I’m studying Electronics and Communication Engineering at Kumaraguru College of Technology. I’m especially interested in microcontrollers, RF circuits and the design of smartphone systems on a chip.</p>
        </div>
        <div>{skills.map(({name,icon:Icon,tools})=><div className="skill reveal flex gap-5" key={name}><Icon/><div><h3>{name}</h3><p>{tools}</p></div></div>)}</div>
      </div></section>
      <section id="experience" className="wrap block-section">
        <Title index="03" label="Experience">Experience &amp; education</Title>
        <div className="record reveal"><div className="micro">2025</div><div><h3>Embedded Systems Intern</h3><strong>Techvolt Software Pvt. Ltd.</strong><p>I programmed sensor inputs and output controls using Embedded C, Arduino and the 8051 architecture. I tested circuits in Proteus and debugged the control logic in Keil µVision.</p></div></div>
        <div className="record reveal"><div className="micro">Expected 2028</div><div><h3>B.E. Electronics and Communication Engineering</h3><strong>Kumaraguru College of Technology</strong></div></div>
      </section>
    </main>
    <Contact/>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
