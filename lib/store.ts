"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Listing, Conversation } from './data'

type UserRole = 'buyer' | 'seller' | null

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AppState {
  user: User | null
  isAuthenticated: boolean
  listings: Listing[]
  conversations: Conversation[]
  savedListings: string[]
  
  // Actions
  login: (user: User) => void
  logout: () => void
  setRole: (role: UserRole) => void
  addListing: (listing: Listing) => void
  saveListing: (listingId: string) => void
  unsaveListing: (listingId: string) => void
  addConversation: (conversation: Conversation) => void
  addMessage: (conversationId: string, message: Conversation['messages'][0]) => void
  updateConversationStatus: (conversationId: string, status: Conversation['status']) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      listings: [],
      conversations: [],
      savedListings: [],

      login: (user) => set({ user, isAuthenticated: true }),
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      setRole: (role) => set((state) => ({
        user: state.user ? { ...state.user, role } : null,
      })),
      
      addListing: (listing) => set((state) => ({
        listings: [...state.listings, listing],
      })),
      
      saveListing: (listingId) => set((state) => ({
        savedListings: [...state.savedListings, listingId],
      })),
      
      unsaveListing: (listingId) => set((state) => ({
        savedListings: state.savedListings.filter((id) => id !== listingId),
      })),
      
      addConversation: (conversation) => set((state) => ({
        conversations: [...state.conversations, conversation],
      })),
      
      addMessage: (conversationId, message) => set((state) => ({
        conversations: state.conversations.map((conv) =>
          conv.id === conversationId
            ? { ...conv, messages: [...conv.messages, message], lastMessageAt: new Date() }
            : conv
        ),
      })),
      
      updateConversationStatus: (conversationId, status) => set((state) => ({
        conversations: state.conversations.map((conv) =>
          conv.id === conversationId ? { ...conv, status } : conv
        ),
      })),
    }),
    {
      name: 'sorting-scrap-storage',
    }
  )
)
