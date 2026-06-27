export interface SectionDef {
  id: string
  index: string
  label: string
}

export const SECTIONS: SectionDef[] = [
  { id: 'hero', index: '00', label: 'Index' },
  { id: 'about', index: '01', label: 'About' },
  { id: 'skills', index: '02', label: 'Skills' },
  { id: 'work', index: '03', label: 'Projects' },
  { id: 'track', index: '04', label: 'Experience' },
  { id: 'contact', index: '05', label: 'Contact' },
]

/** stable identity — safe to use as an effect dependency */
export const SECTION_IDS: string[] = SECTIONS.map((s) => s.id)
