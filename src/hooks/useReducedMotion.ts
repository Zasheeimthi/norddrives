import {useSyncExternalStore} from 'react';
import {motionQuery} from '@/lib/animation';

function subscribe(change:()=>void) {
  const query = matchMedia(motionQuery);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe,()=>matchMedia(motionQuery).matches,()=>true);
}
