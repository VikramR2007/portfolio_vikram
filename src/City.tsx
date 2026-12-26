import {MapPin, CalendarDays, CalendarCheck, BellRing} from 'lucide-react'

const stops=[[120,222],[236,156],[358,226],[472,160]]
const blocks=[
  [67,171,31],[113,145,43],[162,117,19],[211,89,47],[256,63,29],
  [67,258,14],[121,289,36],[173,319,24],[241,292,56],[294,261,33],
  [179,220,32],[228,247,45],[345,140,66],[398,110,33],[449,80,20],
  [291,110,22],[517,227,30],[460,258,52],[408,288,36],[356,318,42]
].sort((a,b)=>a[1]-b[1])
function Building({x,y,h}:{x:number,y:number,h:number}){
  const floors=Array.from({length:Math.floor(h/11)},(_,i)=>i*10+6)
  return <g transform={'translate('+x+' '+(y-h)+')'} stroke="#709dff" strokeWidth=".85" strokeLinejoin="round">
    <path fill="url(#shade)" d={'M-38 0L0 22V'+(h+22)+'L-38 '+h+'Z'}/>
    <path fill="url(#wall)" d={'M38 0L0 22V'+(h+22)+'L38 '+h+'Z'}/>
    <path fill="url(#roof)" d="M0 -22L38 0 0 22 -38 0Z"/>
    <path fill="#153693" d="M0 -15L26 0 0 15 -26 0Z" opacity=".7"/>
    {floors.map(k=><g key={k} transform={'translate(0 '+k+')'} strokeDasharray="5 3" strokeWidth="2.5">
      <path d="M-33 3L-4 20" opacity=".58"/><path d="M33 3L4 20" stroke="#7fcaff"/>
    </g>)}
  </g>
}

export function City({stage}:{stage:number}){
  const Icon=[MapPin,CalendarDays,CalendarCheck,BellRing][stage]
  const [x,y]=stops[stage]
  return <svg className="city" viewBox="0 0 580 360" aria-hidden="true">
    <defs>
      <linearGradient id="roof" x2="1" y2="1"><stop stopColor="#679fff"/><stop offset="1" stopColor="#1f46cb"/></linearGradient>
      <linearGradient id="wall" x2="0" y2="1"><stop stopColor="#2452bf"/><stop offset="1" stopColor="#112657"/></linearGradient>
      <linearGradient id="shade" x2="0" y2="1"><stop stopColor="#102e7e"/><stop offset="1" stopColor="#0b1440"/></linearGradient>
      <pattern id="roads" width="112" height="64" patternUnits="userSpaceOnUse"><path d="M56 0L112 32 56 64 0 32Z" fill="none" stroke="#5384ff" strokeWidth="1.5"/></pattern>
    </defs>
    <rect width="580" height="360" fill="url(#roads)" opacity=".48" className="streets"/>
    {blocks.map(([x,y,h],i)=><Building key={i} x={x} y={y} h={h}/>)}
    <path d="M120 222L236 156 358 226 472 160" stroke="#89dfff" fill="none" strokeWidth="3" className="road"/>
    {stops.map(([cx,cy],i)=><ellipse key={i} rx="10" ry="6" cx={cx} cy={cy} fill={i<=stage?'#c1fbff':'#224ab6'} stroke="#88eeff" strokeWidth="2"/>)}
    <g style={{transform:'translate('+x+'px,'+y+'px)'}} className="pin">
      <ellipse rx="21" ry="12" fill="none" stroke="#85eeff" className="ping"/>
      <path d="M0 -5V-62" stroke="#8ffbff" strokeDasharray="4 3" strokeWidth="2"/>
      <g className="marker">
        <circle r="31" cy="-90" fill="#3059ff" stroke="#adceff" strokeWidth="1.5"/>
        <Icon width="33" height="33" x="-16.5" y="-106.5" color="white"/>
      </g>
    </g>
  </svg>
}
