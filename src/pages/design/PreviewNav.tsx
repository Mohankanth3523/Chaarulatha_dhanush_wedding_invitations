const previewSections = [
  { id: 'colours', label: 'Colours' },
  { id: 'typography', label: 'Typography' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'dividers', label: 'Dividers' },
  { id: 'kolam', label: 'Kolam' },
  { id: 'borders', label: 'Zari borders' },
  { id: 'lamp', label: 'Lamp' },
  { id: 'frames', label: 'Frames' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'layouts', label: 'Layouts' },
  { id: 'motion', label: 'Motion' },
] as const

export function PreviewNav() {
  return (
    <nav aria-label="Design system sections" className="sticky top-0 z-40 border-b border-gold-600/30 bg-ivory-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4">
        <a href="#top" className="shrink-0 py-2 font-script text-3xl leading-none text-gold-700" aria-label="Back to top">
          cd
        </a>
        <ul className="no-scrollbar flex flex-1 gap-1 overflow-x-auto py-1">
          {previewSections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex min-h-11 items-center px-3 font-display text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-ink-900/75 transition-colors duration-500 hover:text-gold-700"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
