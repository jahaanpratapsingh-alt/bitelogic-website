export type EnquiryInterest = 'management' | 'marketing' | 'both';
export type EnquiryDetails = {
  name: string;
  business: string;
  interest: EnquiryInterest;
  requirements?: string;
  services?: string[];
  source?: string;
};

const labels: Record<EnquiryInterest, string> = {
  management: 'Management', marketing: 'Marketing', both: 'Management + Marketing',
};

export function buildEnquiryMessage(details: EnquiryDetails): string {
  const services = Array.from(new Set((details.services || []).map(title => title.trim()).filter(Boolean)));
  const lines = [
    "Hi BiteLogic! I'd like to discuss a setup for my business.",
    '',
    `Name: ${details.name.trim()}`,
    `Business: ${details.business.trim()}`,
    `Interested in: ${labels[details.interest] || labels.both}`,
  ];
  if (services.length) lines.push(`Selected services: ${services.join(', ')}`);
  if (details.requirements?.trim()) lines.push(`What I need: ${details.requirements.trim()}`);
  lines.push('', 'I found the website offer — please share the applicable discount for this setup.');
  lines.push(`Found you through: ${details.source === 'instagram' ? 'Instagram' : 'the BiteLogic website'}`);
  return lines.join('\n');
}
