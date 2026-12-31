import type { ReactNode } from 'react';
import '../globals.css';
export function generateStaticParams(){return ['en','fa','ar','ku'].map(locale=>({locale}));}
export default async function Layout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;return <html lang={locale} dir={['fa','ar','ku'].includes(locale)?'rtl':'ltr'}><body>{children}</body></html>}