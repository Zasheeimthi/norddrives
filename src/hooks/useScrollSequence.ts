'use client';
import {useEffect, type RefObject} from 'react';
import {FrameLoader} from '@/lib/FrameLoader';
import {ScrollTrigger} from '@/lib/animation';
import {useReducedMotion} from './useReducedMotion';
import type {Sequence} from '@/types/animation';

export function useScrollSequence(track:RefObject<HTMLElement|null>,
  canvas:RefObject<HTMLCanvasElement|null>, {directory,mobileDirectory,count}:Sequence) {
  const reduced = useReducedMotion();
  useEffect(()=>{
    const element = track.current;
    const surface = canvas.current;
    const ctx = surface?.getContext('2d');
    if (!element || !surface || !ctx || reduced || count<1) return;
    const small = matchMedia('(max-width: 767px)');
    let loader: FrameLoader | undefined;
    let frame = -1;
    function draw(image:HTMLImageElement) {
      if (!surface || !ctx) return;
      const {width,height} = surface;
      const scale = Math.max(width/image.naturalWidth,height/image.naturalHeight);
      const w = image.naturalWidth*scale, h = image.naturalHeight*scale;
      ctx.drawImage(image,(width-w)/2,(height-h)/2,w,h);
    }
    function resize() {
      if (!surface) return;
      const ratio = Math.min(devicePixelRatio,small.matches?1.5:2,2560/Math.max(surface.clientWidth,surface.clientHeight));
      surface.width = Math.round(surface.clientWidth*ratio);
      surface.height = Math.round(surface.clientHeight*ratio);
      if (frame>=0) loader?.seek(frame);
    }
    function update(progress:number) {
      const next = Math.round(progress*(count-1));
      if (next===frame) return;
      frame = next;
      loader?.seek(frame);
    }
    const trigger = ScrollTrigger.create({
      trigger:element,start:'top top',end:'bottom bottom',
      onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)
    });
    function activate() {
      loader?.dispose();
      loader = new FrameLoader(small.matches && mobileDirectory ? mobileDirectory : directory,count,small.matches,draw);
      frame = -1;
      update(trigger.progress);
    }
    const observer = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) activate();
      else {loader?.dispose(); loader=undefined;}
    },{rootMargin:'400px 0px'});
    const breakpoint = ()=>{if(loader) activate()};
    small.addEventListener('change',breakpoint);
    const size = new ResizeObserver(resize);
    size.observe(surface);
    observer.observe(element);
    return ()=>{
      observer.disconnect();
      size.disconnect();
      small.removeEventListener('change',breakpoint);
      trigger.kill();
      loader?.dispose();
      ctx.clearRect(0,0,surface.width,surface.height);
    };
  },[track,canvas,directory,mobileDirectory,count,reduced]);
}
