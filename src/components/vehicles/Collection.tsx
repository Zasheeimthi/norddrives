import {Arrow} from '@/components/ui/Arrow';
import {useState,useRef,useEffect} from 'react';
import Image from 'next/image';
import {vehicles} from '@/data/vehicles';

type Car=typeof vehicles[number];
const money=(n:number)=>n.toLocaleString('en-US')+' SEK';
const fields=['brand','year','fuel','transmission'] as const;
const groups=['All Cars','New Cars','Pre-Owned','SUV','Sedan','Sports','Electric','Hybrid','Saved'];

export function Collection({start,book}:{start:string;book:(id:string)=>void}){
 const [group,setGroup]=useState(start);
 const [filters,setFilters]=useState<Record<string,string>>({});
 const [saved,setSaved]=useState<string[]>([]);
 const [all,setAll]=useState(false);
 const [selected,select]=useState<Car>(vehicles[0]);
 const modal=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   try{
     const list=JSON.parse(localStorage.getItem('nd-favourites')||'[]');
     if(Array.isArray(list)) queueMicrotask(()=>setSaved(list));
   }catch{}
 },[]);
 function save(id:string){
   const next=saved.includes(id)?saved.filter(key=>key!==id):[...saved,id];
   setSaved(next);
   try{localStorage.setItem('nd-favourites',JSON.stringify(next))}catch{}
 }
 function change(key:string,value:string){setFilters({...filters,[key]:value})}
 const results=vehicles.filter(v=>
   ['All Cars',v.body,v.fuel,v.km?'Pre-Owned':'New Cars',saved.includes(v.id)?'Saved':''].includes(group)
   && fields.every(k=>!filters[k]||String(v[k])===filters[k])
   && (!filters.price||v.price<=Number(filters.price)));
 const photo=(v:Car)=><Image unoptimized width={555} height={344} src={'/images/vehicles/'+v.id+'.webp'} alt={v.brand+' '+v.model}/>;
 return <section className="pad light" id="cars" data-group={group}>
   <div className="kicker">NORDDRIVE · Buyer demo</div>
   <div className="intro"><h2>Explore sample<br/>inventory<em>.</em></h2><p>Filter by budget or fuel, save a car and preview a test drive request. These sample listings are separate from the dealer sandbox.</p></div>
   <div className="groups">{groups.map(g=><button key={g} aria-pressed={g===group} onClick={()=>setGroup(g)}>{g}{g==='Saved'?' ('+saved.length+')':''}</button>)}</div>
   <div className="filters">
    {fields.map(k=><select key={k} aria-label={k} value={filters[k]||''} onChange={e=>change(k,e.target.value)}>
     <option value="">{k==='fuel'?'Fuel type':k[0].toUpperCase()+k.slice(1)}</option>
     {[...new Set(vehicles.map(v=>v[k]))].map(value=><option key={value}>{value}</option>)}
    </select>)}
    <select aria-label="Maximum price" value={filters.price||''} onChange={e=>change('price',e.target.value)}>
      <option value="">Max price</option>{[500000,700000,900000,1200000].map(v=><option value={v} key={v}>{money(v)}</option>)}
    </select>
    <button onClick={()=>{setGroup('All Cars');setFilters({});setAll(false)}}>Reset ↺</button>
   </div>
   <span className="sr-only" aria-live="polite">{results.length} vehicles</span>
   <div className="cars">{results.slice(0,all?undefined:6).map(v=>
    <article key={v.id+group+JSON.stringify(filters)}>
      <div className="carphoto">{photo(v)}<span className="car-year">{v.year} <span aria-hidden="true">/</span> {v.km ? 'Pre-owned' : 'New'}</span></div>
      <button className="heart" aria-label={'Save '+v.model} aria-pressed={saved.includes(v.id)} onClick={()=>save(v.id)}><svg width="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill={saved.includes(v.id)?'currentColor':'none'}><path d="M12 21 3 12C-3 5 6-2 12 5c6-7 15 0 9 7Z"/></svg></button>
      <div className="cartext">
       <span className="car-make">{v.brand}</span>
       <h3><span className="sr-only">{v.brand} </span>{v.model}</h3>
       <dl className="car-specs">
         <div><dt>Mileage</dt><dd>{v.km.toLocaleString('en-US')} km</dd></div>
         <div><dt>Fuel</dt><dd>{v.fuel}</dd></div>
         <div><dt>Gearbox</dt><dd>{v.transmission}</dd></div>
       </dl>
       <strong className="car-price">{v.price.toLocaleString('en-US')} <small>SEK</small></strong>
       <div><button onClick={()=>{select(v);modal.current?.showModal()}}>View Details <Arrow/></button>
       <button onClick={()=>book(v.id)}>Book Test Drive <Arrow/></button></div>
      </div>
    </article>)}</div>
    {!results.length&&<p className="py-8">{group==='Saved'&&!saved.length?'Use the heart on a vehicle to save it here.':'No matches. Reset your filters to see every car.'}</p>}
    {results.length>6&&<button className="action more" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'Show fewer':'View All Vehicles'}<Arrow/></button>}
    <dialog ref={modal} className="details" aria-labelledby="vehicle-title">
      <button className="close" aria-label="Close vehicle details" onClick={()=>modal.current?.close()}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
      <div className="vehicle-layout">
        <div className="vehicle-portrait">
          {photo(selected)}
        </div>
        <div className="vehicle-sheet">
          <header>
            <div className="vehicle-series">{selected.brand} <span aria-hidden="true">/</span> {selected.body}</div>
            <h3 id="vehicle-title"><span className="sr-only">{selected.brand} </span>{selected.model}</h3>
          </header>
          <dl className="vehicle-specs">
            {Object.entries({'Model year':selected.year,Condition:selected.km?'Pre-owned':'New',Mileage:selected.km.toLocaleString('en-US')+' km',Fuel:selected.fuel,Transmission:selected.transmission}).map(([label,value])=>(
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="vehicle-booking">
            <div className="vehicle-price">{selected.price.toLocaleString('en-US')} <span>SEK</span></div>
            <button className="action primary" onClick={()=>{modal.current?.close();book(selected.id)}}>Book a Test Drive <Arrow/></button>
          </div>
        </div>
      </div>
    </dialog>
 </section>
}
