import { create } from "zustand"
import { persist } from "zustand/middleware"

// User types
export type UserRole = "patient" | "practitioner" | "admin" | "ancillary"

export interface UserProfile {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  dateOfBirth?: string
  gender?: string
  profileImage?: string
}

export interface User {
  id: string
  email: string
  role: UserRole
  profile?: UserProfile
}

// Auth store
interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
  updateProfile: (profile: Partial<UserProfile>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (email, password) => {
        // In a real app, you would make an API call here
        // For now, we'll simulate a successful login
        const mockUser: User = {
          id: "1",
          email,
          role: "practitioner",
          profile: {
            firstName: "Elizabeth",
            lastName: "White",
            email,
            profileImage: "/placeholder.svg?height=80&width=80&text=EW",
          },
        }

        set({ user: mockUser, token: "mock-token", isAuthenticated: true })
      },
      register: async (email, password, role) => {
        // In a real app, you would make an API call here
        // For now, we'll simulate a successful registration
        const mockUser: User = {
          id: "1",
          email,
          role,
          profile: {
            firstName: "",
            lastName: "",
            email,
          },
        }

        set({ user: mockUser, token: "mock-token", isAuthenticated: true })
      },
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },
      updateProfile: (profile) => {
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                profile: {
                  ...state.user.profile,
                  ...profile,
                },
              }
            : null,
        }))
      },
    }),
    {
      name: "auth-storage",
    },
  ),
)

// UI store
interface UIState {
  sidebarOpen: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}))
