import {brand} from '@/data/brand';

export function Wordmark(){
  return <a className="wordmark" href="#top" aria-label={brand.name+' home'}>
    <svg viewBox="0 0 58 34" aria-hidden="true">
      <path d="M0 33 13 1h10L10 33zm15 0L27 3l12 16L46 1h11L44 33H34l-7-10-4 10Z"/>
    </svg>{brand.name}
  </a>;
}
