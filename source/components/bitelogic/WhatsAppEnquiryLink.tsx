'use client';
import type {ComponentProps} from 'react';
import {useServiceSelection} from './ServiceSelection';
import {whatsappLink} from '@/lib/site';

export default function WhatsAppEnquiryLink({children,message="Hi BiteLogic! I'd like to discuss a setup for my business.",...props}:Omit<ComponentProps<'a'>,'href'>&{message?:string}){
  const {selectedServices}=useServiceSelection();
  const lines=[message];
  if(selectedServices.length)lines.push('',`Selected services: ${selectedServices.map(s=>s.title).join(', ')}`);
  lines.push('','I found the website offer — please share the applicable discount for this setup.');
  return <a {...props} href={whatsappLink(lines.join('\n'))}>{children}</a>;
}
