'use client';

import {createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode} from 'react';
import {solutions} from '@/lib/solutions';

export type SelectedService = {
  id: string;
  title: string;
  group: 'management' | 'marketing' | 'support';
};

export const serviceOptions: SelectedService[] = [
  ...solutions.map(({slug, title, group}) => ({id: slug, title, group})),
  {id: 'support', title: 'Setup, training & support', group: 'support'},
];

const STORAGE_KEY = 'bitelogic-services-v1';
const validIds = new Set(serviceOptions.map(service => service.id));

export function validateServiceIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter((id): id is string => typeof id === 'string' && validIds.has(id))));
}

type SelectionContext = {
  selectedIds: string[];
  selectedServices: SelectedService[];
  isSelected: (id: string) => boolean;
  toggle: (id: string) => void;
  select: (id: string) => void;
  clear: () => void;
};

const emptySelection: SelectionContext = {
  selectedIds: [], selectedServices: [], isSelected: () => false,
  toggle: () => {}, select: () => {}, clear: () => {},
};
const ServiceSelectionContext = createContext<SelectionContext>(emptySelection);

export function ServiceSelectionProvider({children}: {children: ReactNode}) {
  // The server and first client render agree; session state is restored after hydration.
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const ids = validateServiceIds(JSON.parse(saved));
        setSelectedIds(current => validateServiceIds([...ids, ...current]));
      }
    } catch { /* Selection still works if the browser blocks session storage. */ }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      // Only public service identifiers are stored. Personal form details are never saved.
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch { /* No persistence is preferable to blocking an enquiry. */ }
  }, [selectedIds, restored]);

  const toggle = useCallback((id: string) => {
    if (!validIds.has(id)) return;
    setSelectedIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }, []);

  const select = useCallback((id: string) => {
    if (!validIds.has(id)) return;
    setSelectedIds(current => current.includes(id) ? current : [...current, id]);
  }, []);

  const clear = useCallback(() => setSelectedIds([]), []);
  const isSelected = useCallback((id: string) => selectedIds.includes(id), [selectedIds]);
  const selectedServices = useMemo(() => selectedIds.flatMap(id => {
    const service = serviceOptions.find(item => item.id === id);
    return service ? [service] : [];
  }), [selectedIds]);
  const value = useMemo(() => ({selectedIds, selectedServices, isSelected, toggle, select, clear}),
    [selectedIds, selectedServices, isSelected, toggle, select, clear]);

  return <ServiceSelectionContext.Provider value={value}>{children}</ServiceSelectionContext.Provider>;
}

export function useServiceSelection() {
  return useContext(ServiceSelectionContext);
}
