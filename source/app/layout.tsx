import type { Metadata } from "next";
import "./globals.css";
import "./experience.css";
import "./refinements.css";
import "./mobile-demos.css";
import Motion from '@/components/bitelogic/Motion';
import BrandLoader from '@/components/bitelogic/BrandLoader';
import {ServiceSelectionProvider} from '@/components/bitelogic/ServiceSelection';

export const metadata: Metadata = {
  title: {default:'BiteLogic — Your restaurant. Sorted.',template:'%s | BiteLogic'},
  description: 'Restaurant management, marketing and hands-on support. Explore POS, QR ordering, kitchen workflows, inventory, loyalty, websites and WhatsApp marketing.',
  openGraph: {title:'BiteLogic — Your restaurant. Sorted.',description:'Manage orders. Bring customers back. Simple tools for ordering, billing, stock and customer rewards, with setup and ongoing support.',type:'website'},
  icons: {
    icon: "/brand/mascot.png",
    shortcut: "/brand/mascot.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><ServiceSelectionProvider><BrandLoader/><Motion/>{children}</ServiceSelectionProvider></body>
    </html>
  );
}
