import {useState} from 'react';
import Image from 'next/image';
import {Arrow} from '@/components/ui/Arrow';
import {brand} from '@/data/brand';

const leads=[
 {id:'ex30',car:'Volvo EX30',name:'Liv Anders',stage:'Awaiting reply',message:'Can I bring my current car for a trade-in valuation?',next:'Maja · Reply to Liv',time:'2h 15m'},
 {id:'m4-competition',car:'BMW M4 Competition',name:'Elias Lund',stage:'Test drive',message:'Tuesday works for me. See you at the Stockholm showroom.',next:'Noah · Prepare for Tuesday',time:'42m'},
 {id:'taycan',car:'Porsche Taycan',name:'Ella Strand',stage:'New lead',message:'Do you have a battery health report for this Taycan?',next:'Maja · Send the report',time:'8m'}
];

export function About(){
 const [active,setActive]=useState(0);
 return <section className="showcase pad about" id="about" aria-labelledby="about-heading">
   <Image className="backdrop" fill unoptimized src="/images/showroom/building.webp" alt=""/>
   <div className="feature-copy">
     <div className="kicker">About Merqora</div>
     <h2 id="about-heading">Know who’s<br/>waiting<em>.</em></h2>
     <p>Merqora brings buyer conversations, test drives and sales leads together. See who’s been waiting, what they asked and who on your team will reply.</p>
     <a className="action primary" href={brand.sandboxUrl} target="_blank" rel="noopener noreferrer">Explore the dashboard <Arrow/></a>
   </div>
   <div className="inbox">
     <div className="preview-title"><strong>Lead inbox</strong><span>Sample data</span></div>
     {leads.map((lead,i)=><div className="lead" key={lead.id}>
       <button aria-expanded={i===active} onClick={()=>setActive(active===i?-1:i)}>
         <Image width={76} height={52} unoptimized src={'/images/vehicles/'+lead.id+'.webp'} alt=""/>
         <span><b>{lead.name}</b>{lead.car}</span>
         <span className="elapsed">{lead.time}</span>
         <svg viewBox="0 0 20 20" width="16" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true"><path d="M4 7l6 6 6-6"/></svg>
       </button>
       {i===active&&<div className="lead-detail">
         <span>{lead.stage}</span>
         <blockquote>“{lead.message}”</blockquote>
         <strong>{lead.next}</strong>
       </div>}
     </div>)}
   </div>
 </section>
}

export function Scheduling(){
 const [time,setTime]=useState('');
 return <section className="showcase pad scheduling" aria-labelledby="booking-heading">
   <Image className="backdrop" unoptimized fill src="/images/showroom/inside.webp" alt=""/>
   <div className="feature-copy">
     <div className="kicker">Test drive scheduling</div>
     <h2 id="booking-heading">Book a drive.<br/>Right in chat<em>.</em></h2>
     <p>Merq checks your team’s availability, offers the buyer a choice of times and adds the confirmed test drive to your sales calendar.</p>
     <a className="action primary" href={brand.sandboxUrl+'?view=kalender'} target="_blank" rel="noopener noreferrer">See the calendar <Arrow/></a>
   </div>
   <div className="booking-chat">
     <div className="preview-title">
       <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#ff681f"/><path d="M11 23v-10h14v10h-8l-4 3v-3zM15 18h6" fill="none" stroke="#111" strokeWidth="1.7" strokeLinejoin="round"/></svg>
       <strong>Merq</strong><span>Chat demo</span>
     </div>
     <div className="bubble">Can I try the BMW M4 on Tuesday?</div>
     <div className="answer">Yes, we have three times available in Stockholm. Which works best for you?</div>
     <div className="slots" role="group" aria-label="Choose a demo time for Tuesday">
       {['10:00','13:30','16:00'].map(slot=><button key={slot} aria-pressed={time===slot} onClick={()=>setTime(slot)}>{slot}</button>)}
     </div>
     <div className="booking-status" role="status">{time?<span key={time}>✓ Demo confirmed · Tuesday at {time}</span>:'Pick a time to preview confirmation.'}</div>
   </div>
 </section>
}
