import {useEffect, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {
  ArrowDownRight, ArrowUpRight, ArrowUp, Sun, Moon, Download, Github, Linkedin,
  Mail, Menu, X, Copy, Check, Cpu, Code2, CircuitBoard, Radio, GraduationCap,
  Plus, Minus, Activity, Pause, Play
} from 'lucide-react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {DoorStep, Lab} from './Projects'
import {Board} from './Board'
import {Stage} from './Stage'
import './style.css'
import './projects.css'

gsap.registerPlugin(ScrollTrigger)
const sections = ['Home','Experience','Projects','About']
const email='vik2007rajasekar@gmail.com'
const socials=[
  {name:'GitHub',icon:Github,url:'https://github.com/VikramR2007'},
  {name:'LinkedIn',icon:Linkedin,url:'https://www.linkedin.com/in/vikram-r-59b18332a/'},
  {name:'Email',icon:Mail,url:'mailto:'+email}
]
const skills=[
  {name:'PCB design & testing',icon:CircuitBoard,tools:'Autodesk EAGLE, manual routing, ERC, DRC, soldering and multimeter diagnostics'},
  {name:'Embedded systems',icon:Cpu,tools:'Embedded C, Arduino, 8051, sensors, servo motors and Keil µVision'},
  {name:'RF & circuit simulation',icon:Radio,tools:'ANSYS HFSS, Proteus, LTspice, Vivado and MATLAB'},
  {name:'Software development',icon:Code2,tools:'C, Python, React, TypeScript, Express, PostgreSQL, Redis and Kotlin'}
]
const jobs=[
  {
    title:'PCB Design & Manufacturing Intern',company:'Sunshiv Electronic Solutions',
    date:'June 2026',detail:'15–30 June 2026 · Coimbatore · 90 hours',
    summary:'I designed three PCB layouts in Autodesk EAGLE and assembled and tested two circuits.',
    work:[
      'Created schematics, placed components and routed traces for a 555 timer, a network lead tester and an LED sequencer. I ran electrical and design rule checks on the designs.',
      'Traced the connections on a water-level indicator to understand its circuit. I soldered the indicator and LED sequencer, checked continuity and supply voltage with a multimeter, and verified the outputs.'
    ]
  },
  {
    title:'Embedded Systems Intern',company:'Techvolt Software Pvt. Ltd.',date:'2025',
    summary:'I programmed microcontrollers in Embedded C to read sensors and control outputs.',
    work:['I worked with Arduino and the 8051 architecture, simulated sensor interfaces in Proteus and debugged the control logic in Keil µVision.']
  }
]

function Socials(){
  return <div className="socials flex items-center">{socials.map(({name,icon:Icon,url})=>
    <a href={url} key={name} aria-label={name} title={name}><Icon size={21}/></a>)}</div>
}
function Resume(){
  return <a className="btn secondary" href="./Vikram-R-Resume.pdf" download><Download size={18}/>Download résumé</a>
}

function Nav(){
  const [dark,setDark]=useState(document.documentElement.dataset.theme==='dark')
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState('Home')
  useEffect(()=>{
    const update=()=>{
      const section=sections.filter(s=>document.getElementById(s.toLowerCase())!.getBoundingClientRect().top<innerHeight*.35)
      setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-3?'Contact':section.at(-1)||'Home')
    }
    update()
    window.addEventListener('scroll',update)
    return ()=>window.removeEventListener('scroll',update)
  },[])
  useEffect(()=>{
    if(open) document.querySelector<HTMLAnchorElement>("#navigation a")?.focus({preventScroll:true})
  },[open])
  function toggle(){
    const theme=dark?'light':'dark'
    document.documentElement.dataset.theme=theme
    try{localStorage.setItem('vr-theme',theme)}catch{}
    setDark(!dark)
  }
  return <header onKeyDown={e=>{
    if(e.key==='Escape' && open){
      setOpen(false)
      e.currentTarget.querySelector<HTMLButtonElement>('.menu')?.focus()
    }
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="wrap flex items-center justify-between">
      <a className="brand" href="#home" aria-label="Vikram R home" onClick={()=>setOpen(false)}><img src="./vr.svg" alt=""/></a>
      <nav id="navigation" className={open?'opened':''}>{sections.map(s=><a key={s} href={'#'+s.toLowerCase()} aria-current={active===s?'location':undefined} onClick={()=>setOpen(false)}>{s}</a>)}</nav>
      <div className="flex items-center gap-5">
        <button className="theme" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
        <a className="talk" href="#contact" onClick={()=>setOpen(false)}>Contact <ArrowUpRight size={17}/></a>
        <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}

function Hero(){
  return <section id="home">
    <div className="wrap hero">
      <div className="intro">
        <div className="eyebrow"><Activity size={22}/>Electronics &amp; Communication</div>
        <h1>Vikram R<span>.</span></h1>
        <p className="tagline">Embedded systems &amp; PCB design</p>
        <p className="lead">I’m an engineering student at Kumaraguru College of Technology. I design circuit boards, program microcontrollers and build web and Android applications.</p>
        <div className="actions flex items-center gap-3"><a className="btn primary" href="#projects">View projects <ArrowDownRight size={19}/></a><Resume/></div>
        <div className="base"><Socials/><span><GraduationCap size={18}/>KCT · Class of 2028</span></div>
      </div>
      <Stage/>
    </div>
  </section>
}

function Title({index,children}:{index:string,children:string}){
  return <div className="title"><span className="micro">{index} /</span><h2>{children}</h2></div>
}

function Experience(){
  const [expanded,toggle]=useState<number|null>(null)
  return <section className="block-section wrap split" id="experience">
    <Title index="01">Experience</Title>
    <div className="timeline">{jobs.map(({title,company,date,summary,detail,work},i)=>
      <article key={company} className="job">
        <h3><button onClick={()=>toggle(expanded===i?null:i)} aria-expanded={expanded===i} aria-controls={'job'+i}>
          <span><span className="micro">{date}</span>{title}</span>
          {expanded===i?<Minus/>:<Plus/>}
        </button></h3>
        <strong>{company}</strong>
        <p>{summary}</p>
        <div id={'job'+i} hidden={expanded!==i}>
          {detail&&<p className="meta">{detail}</p>}
          {work.map(item=><p key={item}>{item}</p>)}
        </div>
      </article>
    )}</div>
  </section>
}

const views=[['PCB design',Board],['Electronics lab',Lab],['DoorStep TN',DoorStep]] as const
function Projects(){
  const [index,setIndex]=useState(0)
  const [paused,setPaused]=useState(false)
  const View=views[index][1]
  return <section id="projects" className="wash" data-paused={paused}>
    <div className="wrap block-section">
      <div className="project-heading">
        <Title index="02">Projects</Title>
        <button className="motion" onClick={()=>setPaused(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>}{paused?'Play':'Pause'} motion</button>
      </div>
      <div className="switcher" role="group" aria-label="Choose a project collection">
        {views.map(([name],i)=><button key={name} aria-pressed={index===i} onClick={()=>setIndex(i)}>{name}</button>)}
      </div>
      <View/>
    </div>
  </section>
}

function About(){
  return <section id="about" className="wrap block-section split">
    <div>
      <Title index="03">About me</Title>
      <p className="bio">My solar tracker started with a simple question. How can a small difference in light tell a motor which way to turn?</p>
      <p className="bio">I enjoy following a signal from a sensor through a circuit and into code. I’m also interested in RF design and how smartphone chips bring many functions onto one piece of silicon.</p>
      <div className="education"><GraduationCap/><div><h3>Kumaraguru College of Technology</h3><p>B.E. Electronics and Communication Engineering<br/>Expected graduation in 2028</p></div></div>
    </div>
    <div>{skills.map(({name,icon:Icon,tools})=><div className="skill flex gap-5" key={name}><Icon/><div><h3>{name}</h3><p>{tools}</p></div></div>)}</div>
  </section>
}

function Contact(){
  const [status,setStatus]=useState('')
  async function copy(){
    try{await navigator.clipboard.writeText(email);setStatus('Copied')}
    catch{setStatus('Select the address to copy it')}
    window.setTimeout(()=>setStatus(''),3000)
  }
  return <footer id="contact" className="wash">
    <div className="wrap">
      <Title index="04">Get in touch</Title>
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
      gsap.from('.intro > *, .portrait',{opacity:0,y:12,duration:.5,stagger:.048,ease:'power2.out',clearProps:'transform,opacity'})
      document.querySelectorAll('.title').forEach(el=>{
        gsap.from(el,{y:14,duration:.45,clearProps:'transform',scrollTrigger:{trigger:el,start:'top 98%',once:true}})
      })
    })
    return ()=>mm.revert()
  },[])
  return <>
    <a className="skip" href="#experience">Skip to experience</a>
    <Nav/>
    <main><Hero/><Experience/><Projects/><About/></main>
    <Contact/>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
