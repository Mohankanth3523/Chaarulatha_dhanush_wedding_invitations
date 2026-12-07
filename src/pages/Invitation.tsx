import { useState } from 'react'
import { music } from '@/content/media'
import { useAudio } from '@/hooks/useAudio'
import { Blessings } from '@/sections/Blessings'
import { Countdown } from '@/sections/Countdown'
import { Couple } from '@/sections/Couple'
import { Events } from '@/sections/Events'
import { FloatingDock } from '@/sections/FloatingDock'
import { Hero } from '@/sections/Hero'
import { Invitation } from '@/sections/Invitation'
import { Opening } from '@/sections/Opening'
import { Together } from '@/sections/Together'
import { TopNav } from '@/sections/TopNav'
import { Venue } from '@/sections/Venue'
import { Verses } from '@/sections/Verses'

export default function InvitationPage() {
  // The opening plays once per browser session.
  const [open, setOpen] = useState(() => typeof sessionStorage !== 'undefined' && sessionStorage.getItem('cd-opened') === '1')
  const audio = useAudio(music)

  return (
    <>
      {!open && <Opening onOpen={() => void audio.play()} onDone={() => setOpen(true)} />}
      <TopNav />
      <main id="top">
        <Hero ready={open} />
        <Invitation />
        <Couple />
        <Verses />
        <Countdown />
        <Events />
        <Together />
        <Venue />
      </main>
      <Blessings />
      {open && <FloatingDock playing={audio.playing} musicAvailable={audio.available} onToggleMusic={audio.toggle} />}
    </>
  )
}
