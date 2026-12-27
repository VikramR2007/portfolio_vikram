// Traces are mirrored around the portrait to evoke a fan-out on a circuit board.
const paths = [
  'M0 42H52L136 -42H267',
  'M0 66H72L144 -6H303',
  'M0 90H92L152 30H211',
  'M0 114H168L210 72H330',
  'M0 138H182L246 202H316',
  'M0 162H108L202 256H274',
  'M0 186H84L186 288H332',
  'M0 210H60L172 322H222',
]
function Traces({side}:{side:'left'|'right'}){
  return <svg className={'traces '+side} viewBox="0 -62 340 404" fill="none" aria-hidden="true">
    <defs>
      <marker id={side} markerWidth="10" markerHeight="10" refX="5" refY="5">
        <circle cx="5" cy="5" r="3.2" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4"/>
      </marker>
    </defs>
    {paths.map((d,i)=><path key={d} d={d} markerEnd={'url(#'+side+')'} stroke="currentColor" strokeWidth="1.25" opacity={i%3===1?1:.52}/>)}
  </svg>
}

export function Stage(){
  return <div className="stage">
    <Traces side="left"/><Traces side="right"/>
    <div className="portrait">
      <img src="./vikram-1122.webp" srcSet="./vikram-560.webp 560w, ./vikram-1122.webp 1122w" sizes="(max-width:760px) 70vw, (max-width:1300px) 32vw, 410px" width="1122" height="1402" fetchPriority="high" alt="Vikram R"/>
      <i/><i/><i/><i/>
    </div>
  </div>
}
