import {useState} from 'react'
import {Check, ArrowRight} from 'lucide-react'

const steps = [
  ['Schematic', 'I selected components and drew their connections in EAGLE. Electrical rule checks helped me find missing connections before I moved to the board.'],
  ['Placement', 'I matched each component to a footprint and positioned the parts on the board, leaving room for tracks, solder pads and connectors.'],
  ['Routing', 'I routed the copper traces by hand, choosing track widths and keeping enough clearance between neighbouring connections.'],
  ['Verification', 'I ran design rule checks to catch spacing and clearance errors. On the assembled boards, I checked continuity and supply voltage with a multimeter.']
]
const routes=[
  'M58 96H92L120 68M149 68V110H184','M58 146H101L115 132H184',
  'M184 154H145L112 187H76V212H82M110 212H116','M184 176V212H116',
  'M256 110H298L325 83H374','M256 132H340L358 114H374',
  'M256 154H340L358 172H374','M256 176H289V214H374'
]
function Layout({step}:{step:number}){
  const schematic=step===0
  return <svg viewBox="0 0 440 280" role="img" aria-label={'Illustrative PCB design, '+steps[step][0]}>
    {!schematic&&<>
      <rect x="15" y="19" width="410" height="248" rx="14" fill="#061635"/>
      <rect x="15" y="13" width="410" height="248" rx="14" fill="#153da0" stroke="#719aff" strokeWidth="2"/>
      {[38,402].map(x=>[36,238].map(y=><circle key={x+','+y} cx={x} cy={y} r="9" fill="#0b1834" stroke="#cdac61" strokeWidth="4"/>))}
      <path d="M76 36H355M150 237H270" stroke="#6391ff" strokeDasharray="2 4"/>
    </>}
    <g stroke={schematic?'#8dd7ff':'#75dfff'} fill="none" strokeWidth={schematic?2:5} opacity={step===1?.22:1} strokeDasharray={step===1?'4 6':undefined} strokeLinejoin="round">
      {routes.map(d=><path d={d} key={d}/>)}
    </g>
    <g fill={schematic?'#0b1834':'#10192b'} stroke="#aecbff" strokeWidth="1.2">
      <rect x="192" y="91" width="56" height="104" rx="4"/>
      <path d="M212 91a8 8 0 0 0 16 0"/>
      <rect x="37" y="72" width="42" height="98" rx="4"/>
      <rect x="82" y="204" width="28" height="16" rx="2"/>
      <rect x="107" y="59" width="55" height="18" rx="2"/>
      <rect x="354" y="64" width="40" height="164" rx="4"/>
    </g>
    {[110,132,154,176].map(y=><g key={y}>
      <path d={'M184 '+y+'h8m56 0h8'} stroke="#dbe6ff" strokeWidth="8"/>
      {[184,256].map(x=><circle key={x} cx={x} cy={y} r="4" fill="#091129" stroke="#ffcf7e" strokeWidth="2.8"/>)}
    </g>)}
    {[[58,96],[58,146],[76,212],[116,212],[120,68],[149,68],...[83,114,172,214].map(y=>[374,y])].map(([x,y])=>
      <circle key={x+','+y} cx={x} cy={y} r="6" fill="#071732" stroke="#ffcf7e" strokeWidth="3"/>
    )}
    <g fill="white" fontSize="12" fontFamily="monospace" textAnchor="middle">
      <text x="220" y="148">U1</text><text x="58" y="62">J1</text><text x="374" y="54">J2</text>
      <text x="96" y="236">R1</text><text x="134" y="51">R2</text>
    </g>
    {step===3&&<g fill="none" stroke="#66ffd6" strokeWidth="2" strokeDasharray="5 4">
      <rect x="169" y="79" width="102" height="128" rx="7"/>
      <circle cx="58" cy="96" r="16"/><circle cx="374" cy="214" r="16"/>
    </g>}
  </svg>
}

export function Board(){
  const [step,select]=useState(0)
  return <article className="board">
    <div className="board-copy">
      <div className="micro">Sunshiv internship / Autodesk EAGLE</div>
      <h3>From schematic to PCB</h3>
      <p>I designed boards for a 555 timer, a network lead tester and an LED sequencer. Here’s how I took each circuit from a drawing to a routed layout.</p>
      <div className="board-steps">{steps.map(([name,description],i)=>
        <div key={name}>
          <button aria-expanded={i===step} aria-controls={'step'+i} onClick={()=>select(i)}>
            <span>{i<step?<Check size={16}/>:('0'+(i+1))}</span>{name}<ArrowRight size={17}/>
          </button>
          <p id={'step'+i} hidden={step!==i}>{description}</p>
        </div>
      )}</div>
    </div>
    <figure>
      <div className="micro">0{step+1} / {steps[step][0]}</div>
      <Layout step={step}/>
      <figcaption>Illustrative diagram · Simplified connections</figcaption>
    </figure>
  </article>
}
