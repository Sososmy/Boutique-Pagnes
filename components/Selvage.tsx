// La lisière : bande imprimée en bord de tissu, où les fabricants de wax
// répètent leur nom. Ici elle répète le nom de la boutique ou du modèle.
export default function Selvage({items,vertical=false,className=""}:{items:string[];vertical?:boolean;className?:string}){
 const repeated=Array.from({length:vertical?6:8},()=>items).flat();
 return <div aria-hidden="true" className={`selvage ${vertical?"selvage-vertical":""} ${className}`}>
  <div className="selvage-track">{repeated.map((t,i)=><span key={i} className="selvage-item">{t}</span>)}</div>
 </div>
}
