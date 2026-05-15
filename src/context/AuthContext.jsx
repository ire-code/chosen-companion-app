import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = (username) => {
    setUser({
      name: username,
      favorites: [],
      progress: {
        charactersViewed: 0,
        objectsViewed: 0,
        reflectionsViewed: 0
      }
    })
  }

  const logout = () => {
    setUser(null)
  }

  const toggleFavorite = (item) => {
    setUser((prev) => {
      const exists = prev.favorites.find((f) => f.id === item.id)

      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((f) => f.id !== item.id)
          : [...prev.favorites, item]
      }
    })
  }

  const updateProgress = (type) => {
    setUser((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        [type]: prev.progress[type] + 1
      }
    }))
  }

  const getExplorerLevel = (progress) => {
    const total =
      progress.charactersViewed +
      progress.objectsViewed +
      progress.reflectionsViewed

    if (total < 3) return "Explorador inicial"
    if (total < 8) return "Explorador activo"
    if (total < 15) return "Explorador avanzado"
    return "Explorador experto"
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        toggleFavorite,
        updateProgress,
        getExplorerLevel
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}