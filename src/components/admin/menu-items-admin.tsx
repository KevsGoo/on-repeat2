"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'

interface MenuItem {
  id: string
  label: string
  slug: string
  position: number
  is_visible: boolean
}

export function MenuItemsAdmin() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [newLabel, setNewLabel] = useState('')
  const [newSlug, setNewSlug] = useState('')

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    const { data } = await supabase
      .from('menu_items')
      .select('*')
      .order('position')
    
    if (data) setItems(data)
  }

  const addItem = async () => {
    if (!newLabel || !newSlug) {
      toast.error('Por favor completa todos los campos')
      return
    }

    const { error } = await supabase
      .from('menu_items')
      .insert({
        label: newLabel,
        slug: newSlug,
        position: items.length + 1,
        is_visible: true
      })

    if (error) {
      toast.error('Error al agregar item')
    } else {
      toast.success('Item agregado')
      setNewLabel('')
      setNewSlug('')
      fetchItems()
    }
  }

  const deleteItem = async (id: string) => {
    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Error al eliminar item')
    } else {
      toast.success('Item eliminado')
      fetchItems()
    }
  }

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    const { error } = await supabase
      .from('menu_items')
      .update({ is_visible: !currentVisibility })
      .eq('id', id)

    if (error) {
      toast.error('Error al actualizar visibilidad')
    } else {
      toast.success('Visibilidad actualizada')
      fetchItems()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Agregar Item de Menú
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            placeholder="Label (ej: Home)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="Slug (ej: home)"
            value={newSlug}
            onChange={(e) => setNewSlug(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Button
            onClick={addItem}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Agregar
          </Button>
        </div>
      </Card>

      <div className="grid gap-4">
        {items.map((item) => (
          <Card
            key={item.id}
            className="flex items-center justify-between border-white/10 bg-zinc-950 p-4"
          >
            <div>
              <h4 className="font-archivo text-lg text-white">{item.label}</h4>
              <p className="font-archivo text-sm text-white/60">/{item.slug}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleVisibility(item.id, item.is_visible)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {item.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => deleteItem(item.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
