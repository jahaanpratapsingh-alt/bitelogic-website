import { ReceiptText, QrCode, ScanLine, Smartphone, ChefHat, Package, PackageSearch, ChartNoAxesCombined, UsersRound, Globe2, Gift, MessageCircle, PanelsTopLeft, Headphones, Check, Coffee, UtensilsCrossed, Sandwich, Pizza, CreditCard, ShieldCheck, Settings2 } from 'lucide-react';
const icons: Record<string, typeof ReceiptText> = { ReceiptText, Receipt:ReceiptText, QrCode, ScanLine, Smartphone, ChefHat, Package, PackageSearch, ChartNoAxesCombined, BarChart3:ChartNoAxesCombined, UsersRound, Users:UsersRound, Globe2, Globe:Globe2, Gift, MessageCircle, PanelsTopLeft, AppWindow:PanelsTopLeft, Headphones, Check, Coffee, UtensilsCrossed, Sandwich, Pizza, CreditCard, ShieldCheck, Settings2 };
export function Icon({name,size=23,className=''}:{name:string;size?:number;className?:string}) {
  const Component=icons[name] || PanelsTopLeft;
  return <Component size={size} strokeWidth={1.65} className={className} aria-hidden="true"/>;
}
