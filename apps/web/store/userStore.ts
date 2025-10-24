import { create } from 'zustand'
import { Session, User } from '@supabase/supabase-js'

interface UserStore {
  user: User | null
  session: Session | null
  loading: boolean
  setUser: (user: User | null) => void
  setSession: (session: Session | null) => void
  setLoading: (loading: boolean) => void
}

export const useUserStore = create<UserStore>(set => ({
  user: null,
  session: null,
  loading: true,
  setUser: user => set({ user }),
  setSession: session => set({ session }),
  setLoading: loading => set({ loading }),
}))
