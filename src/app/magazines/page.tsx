"use client"

import { useEffect, useState } from 'react'

export default function MagazinePage() {
  const [magazines, setMagazines] = useState<any[]>([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('magazines') || '[]')
    setMagazines(data)
  }, [])

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">Magazine</h1>

      {magazines.length === 0 ? (
        <p className="text-gray-400">No hay revistas aún</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {magazines.map((mag, i) => (
            <div key={i} className="bg-zinc-900 p-3 rounded-xl">
              <img src={mag.image} alt="" className="w-full rounded-lg" />
              <p className="mt-2 text-sm">{mag.title}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}