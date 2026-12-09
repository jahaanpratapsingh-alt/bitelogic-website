import HomePage from '@/components/bitelogic/HomePage';
import AdLanding from '@/components/bitelogic/AdLanding';
const ads = process.env.BITELOGIC_ADS === '1';
export const metadata = ads ? {title:'Let’s Get You Sorted',description:'A few details. Then a real conversation with BiteLogic on WhatsApp.',robots:{index:false,follow:false}} : {};
export default function Home(){return ads ? <AdLanding/> : <HomePage/>}
