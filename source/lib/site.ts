export const site = {
  name: 'BiteLogic',
  phone: '+91 98106 14836',
  phoneRaw: '+919810614836',
  whatsapp: '919810614836',
  instagram: 'https://www.instagram.com/bitelogic.in/',
  origin: 'https://bitelogic.in',
};
export function whatsappLink(message = "Hi BiteLogic! I'd like to discuss a setup for my business.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
