'use client'
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { Course } from '@/lib/data'

interface CartItem {
  course: Course
  selections: Record<string, string>
}

interface CartContextValue {
  items: CartItem[]
  addItem: (course: Course, selections: Record<string, string>) => void
  removeItem: (courseId: string) => void
  itemCount: number
  isInCart: (courseId: string) => boolean
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mba-cart')
      if (stored) setItems(JSON.parse(stored))
    } catch {}
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('mba-cart', JSON.stringify(items))
  }, [items])

  const addItem = useCallback((course: Course, selections: Record<string, string>) => {
    setItems(prev => {
      const exists = prev.find(i => i.course.id === course.id)
      if (exists) return prev
      return [...prev, { course, selections }]
    })
  }, [])

  const removeItem = useCallback((courseId: string) => {
    setItems(prev => prev.filter(i => i.course.id !== courseId))
  }, [])

  const isInCart = useCallback(
    (courseId: string) => items.some(i => i.course.id === courseId),
    [items]
  )

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, itemCount: items.length, isInCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
