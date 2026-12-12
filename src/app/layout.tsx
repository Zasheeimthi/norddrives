import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter/index.css';
import '@fontsource-variable/manrope/index.css';
import './globals.css';

const title = 'NORDDRIVE | AI Sales Assistant for Car Dealers by Merqora';
const description = 'Explore the NORDDRIVE demo to see how Merqora answers questions about cars in stock, books test drives and routes leads to your dealership’s sales team.';
const site = process.env.NEXT_PUBLIC_SITE_URL;
const image = {url:'/images/hero/m4-1672.webp',width:1672,height:941,alt:'NORDDRIVE digital showroom featuring a graphite BMW M4 Competition'};

export const viewport: Viewport = {themeColor:'#0e0e10'};
export const metadata: Metadata = {
  metadataBase:new URL(site || 'http://127.0.0.1:3010'),
  title,description,applicationName:'NORDDRIVE',
  alternates:site ? {canonical:'/'} : undefined,
  openGraph:{type:'website',siteName:'NORDDRIVE',title,description,url:site,images:[image]},
  twitter:{card:'summary_large_image',title,description,images:[image]},
  robots:{index:false,follow:false}
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
