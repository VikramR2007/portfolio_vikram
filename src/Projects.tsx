import {City} from './City'
import {useState, useRef} from 'react'
import {ArrowUpRight, ArrowRight, ArrowLeft, X, CalendarCheck, MapPin, BellRing, CalendarDays, Sun, Dices, Database, Smartphone, Monitor, Server, Layers} from 'lucide-react'

const stages = [
  {title:'Find a service',detail:'Search for a nearby provider', icon:MapPin, note:'The customer chooses a saved address, shares their location or selects an area manually. The API uses that location to find nearby services.'},
  {title:'Choose a slot',detail:'Check provider availability', icon:CalendarDays, note:'The provider sets availability. Customers can browse the available times and request a booking for the service they need.'},
  {title:'Confirm booking',detail:'Send the request to the provider',icon:CalendarCheck, note:'The API checks who is making the request. Customers can access their own bookings and providers can manage requests for their services.'},
  {title:'Track updates',detail:'Receive a status notification',icon:BellRing, note:'When the provider updates the booking, the platform can deliver the change through server-sent events on the web and push notifications on Android.'}
]
export function DoorStep(){
  const [stage,setStage]=useState(0)
  const modal=useRef<HTMLDialogElement>(null)
  const {icon:Icon,title,detail,note}=stages[stage]
  return <article className="feature">
    <div className="featureCopy">
      <div className="micro">Full stack / Web + Android</div>
      <h3>DoorStep TN</h3>
      <p>One place to find local shops, order products and book services. Customers, shop owners and service providers each get their own tools, connected by a shared API.</p>
      <div className="tags flex flex-wrap gap-2">{['React','TypeScript','Express','PostgreSQL','Kotlin'].map(t=><span key={t}>{t}</span>)}</div>
      <div className="flex flex-wrap items-center gap-6">
        <button className="link" onClick={()=>modal.current?.showModal()}>View architecture <Layers size={17}/></button>
        <a className="link" href="https://github.com/VikramR2007/full_stack_app">GitHub <ArrowUpRight size={17}/></a>
      </div>
    </div>
    <City stage={stage}/>
    <div className="tour">
      <div className="flex items-center justify-between micro">Booking walkthrough <span>0{stage+1} / 04</span></div>
      <div className="steps flex justify-between">{stages.map(({title,icon:Step},i)=>
        <button key={i} title={title} aria-label={title} aria-pressed={stage===i} onClick={()=>setStage(i)}><Step/></button>)}</div>
      <div aria-live="polite" className="tourbody"><h4 key={title}>{title}</h4><p key={note}>{note}</p></div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><Icon size={15}/>{detail}</div>
        <div className="flex gap-2">{[-1,1].map(d=><button className="step" key={d} aria-label={d===1?'Next step':'Previous step'} onClick={()=>setStage((stage+4+d)%4)}>{d===1?<ArrowRight/>:<ArrowLeft/>}</button>)}</div>
      </div>
    </div>
    <dialog ref={modal} aria-labelledby="diagram-name" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <div className="diagram">
        <button className="step" onClick={()=>modal.current?.close()} aria-label="Close diagram"><X/></button>
        <div className="micro">DoorStep TN</div><h3 id="diagram-name">One API, two clients</h3>
        <div className="flow">
          <span><Monitor/>React web</span><span><Smartphone/>Kotlin Android</span>
          <div><Server/>Express + TypeScript API</div>
          <span><Database/>PostgreSQL</span><span><Layers/>Redis + BullMQ</span>
        </div>
        <p>Both clients send requests to the same API. The server checks roles and ownership before allowing a customer, shop or provider to change an order or booking.</p>
        <p>Drizzle connects the API to PostgreSQL. Redis handles sessions and caching, while BullMQ workers process background jobs. This keeps tasks such as sending notifications out of the main request.</p>
        <a className="link" href="https://github.com/VikramR2007/full_stack_app/blob/main/README.md">Read the platform guide <ArrowUpRight size={17}/></a>
      </div>
    </dialog>
  </article>
}
function Temperature(){
  const [temp,set]=useState(35)
  const on=temp>=30
  return <>
    <div className="reading">Switch point <output>30°C</output></div>
    <div className="instrument fan"><svg viewBox="0 0 150 150" aria-hidden="true">
        <defs>
          <linearGradient id="blade" x2="1" y2=".6"><stop stopColor="#5895fc"/><stop offset="1" stopColor="#233770"/></linearGradient>
          <radialGradient id="fanCase"><stop stopColor="#090f22"/><stop offset=".9" stopColor="#081027"/><stop offset="1" stopColor="#314c85"/></radialGradient>
        </defs>
        <rect x="4" y="4" width="142" height="142" rx="18" stroke="#6684cc" fill="#132344"/>
        {[16,134].map(x=>[16,134].map(y=><circle cx={x} cy={y} key={x+','+y} r="4" fill="#070c1b" stroke="#5573ac"/>))}
        <circle cx="75" cy="75" r="65" fill="url(#fanCase)" stroke={on?'#89dafa':'#485268'}/>
        <g className={on?'rotor running':'rotor'} style={{animationDuration:(2.2-(temp-30)*.11)+'s'}}>
          {Array.from({length:7},(_,i)=><path key={i} transform={'rotate('+i*360/7+' 75 75)'} d="M75 75Q28 42 68 16Q82 11 96 20Q70 27 83 70Z" fill="url(#blade)" stroke="#89baff"/>)}
        </g>
        <circle cx="75" cy="75" r="17" fill="#15254c" stroke="#92baff"/>
        <circle cx="75" cy="75" r="5" fill={on?'#8dffed':'#45566c'}/>
      </svg><div><strong>{temp}°C</strong><span className="micro">Fan {on?'on':'off'}</span></div></div>
    <label>Temperature <input type="range" min="15" max="45" value={temp} onChange={e=>set(+e.target.value)}/></label>
  </>
}
function Solar(){
  const [angle,set]=useState(25)
  return <>
    <div className="reading">Panel direction <output>{angle===0?'Upright':angle<0?'Left':'Right'}</output></div>
    <div className="instrument">
      <svg viewBox="0 0 320 160" role="img" aria-label={'Panel tilted '+angle+' degrees'}>
        <path d="M105 148H215M160 148V105" stroke="currentColor" strokeWidth="4"/>
        <path d="M86 62Q160 -18 234 62" stroke="currentColor" strokeDasharray="3 4" fill="none" opacity=".45"/>
        <g transform={'rotate('+angle+' 160 105)'}>
          <Sun x="145" y="5" width="30" height="30" stroke="#ffbc55"/>
          <path d="M160 39V90M130 50V90M190 50V90" className="lightRays" stroke="#ffbc55" strokeDasharray="3 4"/>
          <rect x="102" y="92" width="116" height="23" fill="#1b3d87" stroke="currentColor" strokeWidth="2" rx="3"/>
          <path d="M102 103H218 M125 92V115 M148 92V115 M172 92V115 M195 92V115" stroke="currentColor"/>
        </g>
      </svg>
    </div>
    <label>Light angle <input type="range" min="-40" max="40" value={angle} onChange={e=>set(+e.target.value)}/><output>{angle}°</output></label>
  </>
}
function Wave(){
  const [freq,set]=useState(5.8)
  const points=Array.from({length:301},(_,x)=>x+10+','+(57-31*Math.sin(2*Math.PI*x*freq/300))).join(' ')
  return <>
    <div className="reading">Signal period <output>{(1000/freq).toFixed(1)} ps</output></div>
    <div className="instrument">
      <svg viewBox="0 0 320 160" role="img" aria-label="Wave over a microstrip cross-section">
        <path d="M10 57H310" stroke="currentColor" strokeDasharray="3 5"/>
        <path className="scan" d="M0 19V95" stroke="currentColor" opacity=".6"/>
        <polyline points={points} className="waveform" fill="none" stroke="currentColor" strokeWidth="2"/>
        <path fill="#bf793d" d="M116 96h88v10h-88zM35 135h250v5H35z"/>
        <path fill="#183877" d="M35 106h250v29H35z"/>
        <text x="160" y="125" textAnchor="middle" fill="white" fontSize="12">Dielectric substrate</text>
      </svg>
    </div>
    <label>Frequency <input type="range" min="2.4" step=".1" max="7" value={freq} onChange={e=>set(+e.target.value)}/><output>{freq.toFixed(1)} GHz</output></label>
  </>
}
function Dice(){
  const [value,set]=useState(5)
  const [rolling,spin]=useState(false)
  const segments=['','bc','abdeg','abcdg','bcfg','acdfg','acdefg'][value]
  function roll(){
    spin(true)
    let count=0
    const timer=setInterval(()=>{
      set(1+Math.floor(Math.random()*6))
      if(++count===7){clearInterval(timer);spin(false)}
    },75)
  }
  return <>
    <div className="reading">Counter <output>{rolling?'Counting':'Stopped'}</output></div>
    <div className="instrument">
      <svg viewBox="0 0 320 160" aria-label={'Rolled '+value} role="img">
        {['M49 0h42','M96 6v40','M96 58v40','M49 104h42','M44 58v40','M44 6v40','M49 52h42'].map((d,i)=>
          <path key={i} transform="translate(36 28)" d={d} stroke="currentColor" strokeWidth="8" opacity={segments.includes('abcdefg'[i])?1:.1}/>)}
        {[1,2,3,4,5,6].map(n=><circle key={n} cx={200+((n-1)%2)*36} cy={44+36*Math.floor((n-1)/2)} r="9" fill="currentColor" opacity={value>=n?1:.1}/>)}
      </svg>
    </div>
    <button className="roll" disabled={rolling} onClick={roll}><Dices size={18}/>Roll dice <span aria-live="polite">{rolling?'…':value}</span></button>
  </>
}
const demos=[
  {name:'Temperature-controlled fan',type:'Arduino',body:'A sensor triggers the fan when the room warms up. Move the slider across the demo threshold of 30°C.',Demo:Temperature},
  {name:'Solar tracker',type:'Arduino + LDR',body:'Light sensors guide a servo toward the brighter side. Move the light source to see how the panel follows.',Demo:Solar},
  {name:'5.8 GHz microstrip',type:'ANSYS HFSS',body:'I studied impedance at 5.8 GHz in HFSS. This illustration shows how frequency changes the number of cycles in a nanosecond.',Demo:Wave},
  {name:'Digital dice',type:'Proteus',body:'A timer clocks a counter through six possible values. Roll to see the result on the LEDs and seven-segment display.',Demo:Dice}
]
export function Lab(){
  return <div className="lab">
    <h3>Electronics lab</h3><p>Try four simulations based on my prototypes and circuit designs. All readings are illustrative.</p>
    <div className="grid md:grid-cols-2 gap-6">
      {demos.map(({name,type,body,Demo},i)=><article key={name} className="experiment">
        <div className="micro">0{i+1} / {type}</div><h4>{name}</h4><p>{body}</p>
        <div className="demo"><Demo/></div>
      </article>)}
    </div>
  </div>
}
