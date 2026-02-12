'use client'

import { useState } from 'react'
import PandaAvatar from '@/components/PandaAvatar'
import ValentineCard from '@/components/ValentineCard'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-8 max-w-2xl w-full">
        <PandaAvatar />
        <ValentineCard />
      </div>
    </main>
  )
}
