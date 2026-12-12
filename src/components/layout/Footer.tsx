import {useRef,useState} from 'react';
import {brand} from '@/data/brand';
import {navigation} from '@/data/navigation';
import {Wordmark} from '@/components/ui/Wordmark';

const policies=['Terms and Conditions','Privacy Policy'];

export function Footer({browse,clear}:{browse:()=>void;clear:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [policy,setPolicy]=useState('');
 const [notice,setNotice]=useState('');
 return <footer className="site-footer">
   <div className="footer-grid">
     <div>
       <Wordmark/>
       <p>{brand.tagline}</p>
       <div className="socials">
         <a aria-label="Facebook" href={brand.facebook} target="_blank" rel="noopener noreferrer">
           <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3.2l.5-3.5H14V7.2c0-1 .3-1.8 1.9-1.8H18V2.2C17.6 2.1 16.4 2 15 2c-3 0-5 1.8-5 5.1v2.4H7V13h3v9z"/></svg>
         </a>
         <a aria-label="Instagram" href={brand.instagram} target="_blank" rel="noopener noreferrer">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
         </a>
       </div>
     </div>
     <nav aria-label="Explore"><h2>Explore</h2>
       {navigation.map(({id,name})=><a key={id} href={'#'+id} onClick={e=>{if(id==='cars'){e.preventDefault();browse()}}}>{name}</a>)}
     </nav>
     <nav aria-label="Dealer tools"><h2>Dealer tools</h2>
       <a href={brand.sandboxUrl}>Try Sandbox ↗</a>
       <a href={brand.adminUrl}>Dealer login ↗</a>
     </nav>
     <address><h2>Contact us</h2>
       <span><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>{brand.street}<br/>{brand.city}</span>
       <span><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>{brand.email}</span>
       <span><svg viewBox="0 0 24 24"><path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a17 17 0 0 1-6-6l2-2-2-5Z"/></svg>{brand.mobile}</span>
     </address>
   </div>
   <div className="footer-base">
     <small>© 2026 {brand.name}. All Rights Reserved.</small>
     {policies.map(name=><button key={name} onClick={()=>{setNotice('');setPolicy(name);dialog.current?.showModal()}}>{name}</button>)}
   </div>
   <dialog ref={dialog} className="details" aria-labelledby="policy-heading"><div className="panel">
     <h2 id="policy-heading">{policy}</h2>
     {policy===policies[0]?<>
       <p>NORDDRIVE is a fictional dealership demonstrating Merqora. Vehicles, prices, appointments and contact details are examples.</p>
       <p>Submitting the form does not reserve a vehicle or book a test drive. The dealer sandbox uses separate sample data.</p>
     </>:<>
       <p>This demo validates the contact form in your browser. It does not send the information to a dealership. Please use sample details.</p>
       <p>Saved vehicle IDs stay in this browser until you remove them or clear site data. External sites have their own privacy policies.</p>
       <button onClick={()=>{clear();setNotice('Saved cars cleared.')}}>Clear saved cars</button>
       <div role="status">{notice}</div>
     </>}
     <button className="action primary" onClick={()=>dialog.current?.close()}>Close</button>
   </div></dialog>
 </footer>
}
