'use client';

import {useRef, useState, useEffect} from 'react';
import {StickyMediaStage} from '@/components/animation/StickyMediaStage';
import {gsap} from '@/lib/animation';
import {Wordmark} from '@/components/ui/Wordmark';
import {brand} from '@/data/brand';
import {navigation} from '@/data/navigation';
import {hero} from '@/data/hero';
import {vehicles} from '@/data/vehicles';

import {Arrow} from '@/components/ui/Arrow';

export function Hero({browse}:{browse:(type:string)=>void}){
  const root=useRef<HTMLElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const [step,setStep]=useState(1);
  const car=vehicles[0];
  const [active,setActive]=useState('');

  useEffect(()=>{
    const bar=root.current!.querySelector('header')!;
    const sync=()=>{
      bar.classList.toggle('solid',window.scrollY>16);
      const line=bar.offsetHeight+Math.min(150,innerHeight*.2);
      const section=['cars','services','about','contact'].map(id=>document.getElementById(id)).find(el=>{
        const box=el?.getBoundingClientRect();
        return box && box.top<=line && box.bottom>line;
      });
      setActive(section?.id || (root.current!.getBoundingClientRect().bottom>line?'top':''));
    };
    const observer=new MutationObserver(sync);
    observer.observe(document.querySelector('main')!,{subtree:true,childList:true,attributes:true,attributeFilter:['data-group']});
    window.addEventListener('resize',sync);
    sync();
    window.addEventListener('scroll',sync);
    const media=gsap.matchMedia(root);
    media.add({portrait:'(max-aspect-ratio: 11/10)',always:'all',reduce:'(prefers-reduced-motion: reduce)'},ctx=>{
      if(ctx.conditions?.reduce) return;
      const portrait=ctx.conditions?.portrait;
      gsap.timeline({
        scrollTrigger:{trigger:root.current,start:'top top',end:'bottom bottom',scrub:.45,
          onUpdate:({progress})=>{
            setStep(1+Math.round(progress*3));
          }}
      }).to('.pitch',{yPercent:-12,autoAlpha:0,duration:.48,ease:'power1.in'},0)
        .to('.dolly',{scale:1.32,xPercent:portrait?0:-20,yPercent:portrait?-21:0,duration:1,ease:'sine.inOut'},0);
      return ()=>{setStep(1)};
    });
    return ()=>{observer.disconnect();window.removeEventListener('resize',sync);media.revert();window.removeEventListener('scroll',sync)};
  },[]);

  const menu=navigation.map(({name,id})=><a key={name} href={'#'+id}
    aria-current={active===id?'location':undefined}
    onClick={event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      dialog.current?.close();
      if(id==='cars'){event.preventDefault();browse('All Cars')}
    }}>{name}</a>);
  return <section ref={root} className="hero" aria-label={brand.name}>
    <header>
      <Wordmark/>
      <nav aria-label="Main">{menu}</nav>
      <div className="header-actions">
        <a className="action primary sandbox" href={brand.sandboxUrl} target="_blank" rel="noopener noreferrer">
          Try Sandbox <Arrow/><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <button className="hamburger" aria-haspopup="dialog" aria-label="Open navigation" onClick={()=>dialog.current?.showModal()}><span/><span/></button>
    </header>
    <StickyMediaStage screens={1.85}>
      <div className="dolly">
        <div className="photo">
          <picture>
            <source media="(max-width: 740px)" srcSet={hero.mobile}/>
            <img src={hero.photo} width="1672" height="941" fetchPriority="high" alt={hero.alt}/>
          </picture>
          <div className="ignition" aria-hidden="true"/>
          <div className="headlights" aria-hidden="true"/>
        </div>
      </div>
      <div className="pitch">
        <div className="kicker">{hero.eyebrow}</div>
        <h1>{hero.lines.map((line,i)=><span key={line}><span>{line}{i===1?<em>.</em>:' '}</span></span>)}</h1>
        <p>{hero.description}</p>
        <div className="actions">
          <button className="action primary" onClick={()=>browse('All Cars')}>Explore cars<Arrow/></button>
          <a className="action book" href="#reveal">How it works</a>
        </div>
      </div>
      <div className="rail">
        <div className="count">0{step}<span><i style={{transform:'scaleX('+step/4+')'}}/></span><b>04</b></div>
        <button className="scroll" onClick={()=>document.getElementById('reveal')?.scrollIntoView()}>
          <span>Scroll to explore</span><Arrow/>
        </button>
        <div className="caption">
          <strong>{car.brand} {car.model}</strong>
          <div>{hero.specs.map(spec=><span key={spec}>{spec}</span>)}</div>
        </div>
      </div>
    </StickyMediaStage>
    <dialog ref={dialog} aria-labelledby="panel-title" onClick={e=>{
      if(e.target===dialog.current) e.currentTarget.close();
    }}>
      <div className="panel">
        <button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
        <div className="kicker">{brand.name} / Demo</div>
        <h2 id="panel-title">Menu</h2><nav>{menu}</nav>
      </div>
    </dialog>
  </section>;
}

