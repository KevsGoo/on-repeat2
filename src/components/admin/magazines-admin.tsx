"use client"

import { useState, useEffect } from "react"

export function MagazineAdmin() {
  const [title, setTitle] = useState("")
  const [image, setImage] = useState("")
  const [magazines, setMagazines] = useState<any[]>([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("magazines") || "[]")
    setMagazines(data)
  }, [])

  const addMagazine = () => {
    if (!title || !image) return

    const newMag = { title, image }
    const updated = [newMag, ...magazines]

    localStorage.setItem("magazines", JSON.stringify(updated))
    setMagazines(updated)

    setTitle("")
    setImage("")
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Subir Revista</h2>

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 bg-zinc-900 border border-zinc-700 rounded"
      />

      <input
        type="text"
        placeholder="URL de la imagen"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="w-full p-3 bg-zinc-900 border border-zinc-700 rounded"
      />

      <button
        onClick={addMagazine}
        className="bg-white text-black px-6 py-3 rounded"
      >
        Subir
      </button>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {magazines.map((mag, i) => (
          <img key={i} src={mag.image} className="rounded" />
        ))}
      </div>
    </div>
  )
}