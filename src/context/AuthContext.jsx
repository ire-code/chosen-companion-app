import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react'

import { reflections as initialReflections } from '../data/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {

  /* ------------------ */
  /* USER STATE (LOCAL) */
  /* ------------------ */

  const [user, setUser] = useState(() => {

    const savedUser =
      localStorage.getItem('companionUser')

    return savedUser
      ? JSON.parse(savedUser)
      : null
  })

  /* --------------------------- */
  /* USER REFLECTIONS (SEPARATE) */
  /* --------------------------- */

  const [userReflections, setUserReflections] = useState([])

  /* ------------------ */
  /* LOCAL STORAGE SAVE */
  /* ------------------ */

  useEffect(() => {

    localStorage.setItem(
      'companionUser',
      JSON.stringify(user)
    )

  }, [user])

  /* ------------------ */
  /* LOGIN */
  /* ------------------ */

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

    setUserReflections([]) // reset cada login
  }

  /* ------------------ */
  /* LOGOUT */
  /* ------------------ */

  const logout = () => {
    setUser(null)
    setUserReflections([])
  }

  /* ------------------ */
  /* ADD REFLECTION */
  /* ------------------ */

  const addReflection = (text) => {

    setUserReflections((prev) => [

      ...prev,

      {
        id: Date.now(),
        text
      }

    ])

  }

  /* ------------------ */
  /* FAVORITES */
  /* ------------------ */

  const toggleFavorite = (item) => {

    setUser((prev) => {

      const exists =
        prev.favorites.find(
          (f) => f.id === item.id
        )

      return {

        ...prev,

        favorites: exists
          ? prev.favorites.filter(
              (f) => f.id !== item.id
            )
          : [...prev.favorites, item]

      }

    })

  }

  /* ------------------ */
  /* PROGRESS */
  /* ------------------ */

  const updateProgress = (type) => {

    setUser((prev) => ({

      ...prev,

      progress: {

        ...prev.progress,

        [type]:
          prev.progress[type] + 1

      }

    }))

  }

  /* ------------------ */
  /* LEVEL SYSTEM */
  /* ------------------ */

  const getExplorerLevel = (progress) => {

    const total =
      progress.charactersViewed +
      progress.objectsViewed +
      progress.reflectionsViewed

    if (total < 3)
      return 'Explorador inicial'

    if (total < 8)
      return 'Explorador activo'

    if (total < 15)
      return 'Explorador avanzado'

    return 'Explorador experto'
  }

  /* ------------------ */
  /* PROVIDER */
  /* ------------------ */

  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        toggleFavorite,
        updateProgress,
        getExplorerLevel,
        addReflection,
        userReflections
      }}
    >

      {children}

    </AuthContext.Provider>

  )

}

export function useAuth() {
  return useContext(AuthContext)
}