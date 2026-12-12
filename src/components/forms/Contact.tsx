import {Arrow} from '@/components/ui/Arrow';
import {useState} from 'react';
import Image from 'next/image';
import {vehicles} from '@/data/vehicles';
import {brand} from '@/data/brand';
import {services} from '@/data/services';

export function Contact({vehicle,topic}:{vehicle:string;topic:string}){
 const [state,setState]=useState('ready');
 const [subject,setSubject]=useState(topic);
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Stockholm'});
 return <section id="contact" className="split light">
   <div className="scene"><Image fill unoptimized src="/images/showroom/keys.webp" alt="A customer collecting the keys to a new car"/></div>
   <div className="pad">
     <div className="kicker">Buyer demo · Contact the showroom</div>
     <h2>Plan a<br/>showroom visit<em>.</em></h2>
     <p>Choose a car and a preferred date for your visit to {brand.name} in {brand.location}.</p>
     {state==='sent'?<div role="status" className="py-10"><h3>Demo complete.</h3><p>Your request passed validation. Nothing was sent or stored.</p><button className="action primary" onClick={()=>setState('ready')}>Start again</button></div>:
     <form onSubmit={e=>{e.preventDefault();setState('loading');setTimeout(()=>setState('sent'),750)}}>
       <label>Full name<input required autoComplete="name" pattern=".*\S.*" placeholder="First and last name"/></label>
       <label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com"/></label>
       <label>Phone number<input type="tel" required autoComplete="tel" pattern="[+0-9 ]{7,20}" title="Use 7–20 characters with digits, spaces or a plus sign" placeholder="+46 70 123 45 67"/></label>
       <label>Enquiry type<select value={subject} onChange={e=>setSubject(e.target.value)}>{[...services,'General enquiry'].map(s=><option key={s}>{s}</option>)}</select></label>
       <label>Preferred vehicle<select defaultValue={vehicle} required={subject==='Test Drive'}><option value="">Choose a car</option>{vehicles.map(v=><option key={v.id} value={v.id}>{v.brand} {v.model}</option>)}</select></label>
       <label>Preferred date<input type="date" min={today} required={subject==='Test Drive'}/></label>
       <label><span>Message <small>Optional</small></span><textarea rows={2} placeholder="How can we help?"/></label>
       <small>Use sample details. This preview won’t reserve a time or create a lead.</small>
       <button className="action primary" disabled={state==='loading'}>{state==='loading'?'Checking…':subject==='Test Drive'?'Preview test drive':'Preview request'}<Arrow/></button>
     </form>}
   </div>
 </section>
}
