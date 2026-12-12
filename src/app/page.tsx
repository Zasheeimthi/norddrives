'use client';

import {useEffect,useState} from 'react';
import {Arrow} from '@/components/ui/Arrow';
import Image from 'next/image';
import { Hero } from '@/components/sections/Hero';
import { Collection } from '@/components/vehicles/Collection';
import { Contact } from '@/components/forms/Contact';
import {Footer} from '@/components/layout/Footer';
import './footer.css';
import {brand} from '@/data/brand';
import {lifestyles,features,questions,handoff} from '@/data/sections';
import './hero.css';
import './landing.css';
import './controls.css';
import './showcase.css';
import {About,Scheduling} from '@/components/sections/Showcase';

function scene(name:string,alt=''){
 return <Image fill unoptimized src={'/images/showroom/'+name+'.webp'} alt={alt}/>;
}
function scrollAfterLayout(id:string){
 // Wait for the selected inventory or booking form to render first.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   document.getElementById(id)?.scrollIntoView({block:'start'});
 }));
}

export default function Page() {
 const [collection,setCollection]=useState({start:'All Cars',key:0});
 const [enquiry,setEnquiry]=useState({vehicle:'',topic:'Test Drive',key:0});
 const [review,setReview]=useState(0);
 const [service,setService]=useState(0);
 function go(id:string,hash=id){
   if(location.hash!=='#'+hash)history.pushState(null,'','#'+hash);
   scrollAfterLayout(id);
 }
 function browse(start='All Cars'){
   setCollection(old=>({start,key:old.key+1}));
   go('cars',start==='New Cars'?'new-cars':start==='Pre-Owned'?'pre-owned':'cars');
 }
 function book(vehicle='',topic='Test Drive'){
   setEnquiry(old=>({vehicle,topic,key:old.key+1}));
   go('contact');
 }
 useEffect(()=>{
   function restore(){
     const type=location.hash==='#new-cars'?'New Cars':location.hash==='#pre-owned'?'Pre-Owned':location.hash==='#cars'?'All Cars':'';
     if(type){
       setCollection(old=>({start:type,key:old.key+1}));
       scrollAfterLayout('cars');
     }
   }
   restore();
   window.addEventListener('hashchange',restore);
   return ()=>{window.removeEventListener('hashchange',restore)};
 },[]);
 return <><main id="top">
   <Hero browse={browse} />
   <section id="reveal" className="split reveal">
     <div className="scene">{scene('profile','Graphite BMW M4 in profile')}</div>
     <div className="pad"><div className="kicker">How Merqora works · Example</div>
       <h2>One chat.<br/>One booking<em>.</em></h2>
       <ol className="handoff">{handoff.map(([number,who,text])=><li key={who}><span>{number}</span><div><strong>{who}</strong><p>{text}</p></div></li>)}</ol>
       <a className="action primary" href={brand.sandboxUrl+'?view=leads/0'} target="_blank" rel="noopener noreferrer">Open a sample lead <Arrow/></a>
     </div>
   </section>
   <Collection key={'cars-'+collection.key} start={collection.start} book={book}/>
   <Scheduling/>
   <section className="lifestyles" aria-label="Browse by lifestyle">{lifestyles.map(([name,line,type],i)=>
     <button key={name} onClick={()=>browse(type)}>
       <Image fill unoptimized src={'/images/lifestyle/'+name+'.webp'} alt=""/>
       <span>0{i+1}<Arrow/></span><strong>{name}</strong>{line}
     </button>)}</section>
   <section id="services" className="pad split light">
    <div><div className="kicker">Merqora services</div><h2>Tools for your<br/>sales team<em>.</em></h2>
    {features.map(([title,description,view,label],i)=><div key={title} className="service">
       <button aria-expanded={service===i} onClick={()=>setService(i===service?-1:i)}><small>0{i+1}</small>{title}<span>{service===i?'−':'+'}</span></button>
       {service===i&&<div><p>{description}</p><a className="feature-link" href={brand.sandboxUrl+'?view='+view} target="_blank" rel="noopener noreferrer">{label} <Arrow/></a></div>}
    </div>)}</div>
    <div className="scene">{scene(features[service]?.[4]||'building')}</div>
   </section>
   <About/>
   <section className="pad reviews split">
    <div><div className="kicker">Dealer FAQ</div><h2>Questions from<br/>dealers<em>.</em></h2></div>
    <div><div className="slides" aria-live="polite">{questions.map(([question,text],i)=>
      <blockquote key={question} aria-hidden={review!==i} style={{transform:'translateX(-'+100*review+'%)'}}>
       <span>0{i+1} / 0{questions.length}</span><p>{question}</p><div>{text}</div>
      </blockquote>)}</div>
      <div className="switches">{[-1,1].map(d=><button key={d} aria-label={d<0?'Previous question':'Next question'} onClick={()=>setReview((review+d+questions.length)%questions.length)}><Arrow/></button>)}</div>
    </div>
   </section>
   <Contact {...{vehicle:enquiry.vehicle,topic:enquiry.topic}} key={'contact-'+enquiry.key}/>
   <section className="film pad coast">{scene('coast')}<h2>Try the dealer<br/>dashboard<em>.</em></h2>
    <p>Open a sample lead, read the chat and find the appointment on the calendar. No sign-in required.</p>
    <a className="action primary" href={brand.sandboxUrl} target="_blank" rel="noopener noreferrer">Try Sandbox <Arrow/></a>
   </section>
 </main>
 <Footer browse={()=>browse()} clear={()=>{localStorage.removeItem('nd-favourites');setCollection(old=>({...old,key:old.key+1}))}}/>
 </>;
}



