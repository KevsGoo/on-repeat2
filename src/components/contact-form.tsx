"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface ContactFormProps {
  isOpen: boolean
  onClose: () => void
}

export function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        }])

      if (error) throw error
      
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' })
        onClose()
      }, 2000)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Hubo un error al enviar el formulario. Por favor intenta de nuevo.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 sm:p-6"
        >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative w-full max-w-lg bg-black rounded-xl p-6 sm:p-8 text-white border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-8">
                <h2 className="text-2xl font-bold tracking-[0.2em] text-white">CONTACT</h2>
                <button
                  onClick={onClose}
                  className="p-1 border border-white/20 hover:border-white transition-colors rounded-md"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <h3 className="text-xl font-bold mb-2 tracking-widest uppercase">Thank You</h3>
                  <p className="text-white/60">We will get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-xs font-archivo uppercase tracking-widest text-white/50 block">Name *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Input
                          required
                          placeholder="First Name"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="bg-white/5 text-white h-10 rounded-none border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 placeholder:text-white/20"
                        />
                      </div>
                      <div className="space-y-1">
                        <Input
                          required
                          placeholder="Last Name"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="bg-white/5 text-white h-10 rounded-none border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 placeholder:text-white/20"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-archivo uppercase tracking-widest text-white/50 block">Email Address *</label>
                    <Input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-white/5 text-white h-10 rounded-none border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-archivo uppercase tracking-widest text-white/50 block">Subject *</label>
                    <Input
                      required
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-white/5 text-white h-10 rounded-none border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 placeholder:text-white/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-archivo uppercase tracking-widest text-white/50 block">Message *</label>
                    <Textarea
                      required
                      rows={4}
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-white/5 text-white rounded-none border-white/10 focus-visible:ring-1 focus-visible:ring-white/20 resize-none placeholder:text-white/20"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-white text-black h-12 rounded-none hover:bg-white/90 transition-all duration-300 font-archivo font-bold tracking-[0.2em] text-xs uppercase"
                    >
                      {isSubmitting ? 'Sending...' : 'Submit'}
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
