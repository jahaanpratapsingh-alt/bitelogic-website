'use client';

import {Check, Plus} from 'lucide-react';
import {serviceOptions, useServiceSelection} from './ServiceSelection';

export default function SelectServiceButton({id, title, className = ''}: {id: string; title?: string; className?: string}) {
  const {isSelected, toggle} = useServiceSelection();
  const service = serviceOptions.find(item => item.id === id);
  if (!service) return null;
  const selected = isSelected(id);
  const label = selected
    ? `Remove ${title || service.title} from my enquiry`
    : `Include ${title || service.title} in my enquiry`;

  return <button
    type="button"
    className={`service-select-button${selected ? ' is-selected' : ''}${className ? ` ${className}` : ''}`}
    aria-label={label}
    aria-pressed={selected}
    title={label}
    onClick={() => toggle(id)}
  >{selected ? <Check size={18} aria-hidden="true"/> : <Plus size={18} aria-hidden="true"/>}</button>;
}
