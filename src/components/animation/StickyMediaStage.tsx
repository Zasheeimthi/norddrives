'use client';
import Image from 'next/image';
import {useRef,type ReactNode,type CSSProperties} from 'react';
import {useScrollSequence} from '@/hooks/useScrollSequence';
import type {Sequence} from '@/types/animation';

type Props = {sequence?:Sequence; poster?:string; alt?:string; screens?:number; children?:ReactNode};

export function StickyMediaStage({sequence,poster,alt,screens=3,children}:Props) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useScrollSequence(track,canvas,sequence ?? {directory:'',count:0});
  return <div ref={track} className="media-track"
    style={{'--distance':Math.max(1.1,screens)*100+'svh'} as CSSProperties}>
    <div className="media-stage">
      {poster && <Image fill unoptimized src={poster} alt={alt ?? ''}/>}
      {sequence && <canvas ref={canvas} aria-hidden="true"/>}
      {children}
    </div>
  </div>;
}

