'use client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);
export {gsap, ScrollTrigger};
export const motionQuery = '(prefers-reduced-motion: reduce)';

// Call inside an effect and return the disposer.
export function reveal(element: HTMLElement, distance = 26) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(element, {y:distance, opacity:0, duration:.8, ease:'power3.out',
      scrollTrigger:{trigger:element,start:'top 90%',once:true}});
  });
  return () => media.revert();
}
