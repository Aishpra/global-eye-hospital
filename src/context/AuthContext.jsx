// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react'
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        // Fetch user profile (branch, role) from Firestore
        try {
          const profileDoc = await getDoc(doc(db, 'staff', firebaseUser.uid))
          if (profileDoc.exists()) {
            setUserProfile({ uid: firebaseUser.uid, ...profileDoc.data() })
          } else {
            // Fallback profile if not in Firestore yet
            setUserProfile({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              branch: 'kathmandu',
              role: 'admin',
              name: 'Staff'
            })
          }
        } catch {
          setUserProfile({ uid: firebaseUser.uid, email: firebaseUser.email, branch: 'kathmandu', role: 'admin' })
        }
      } else {
        setUser(null)
        setUserProfile(null)
      }
      setLoading(false)
    })
    return unsub
  }, [])

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)
  const logout = () => signOut(auth)

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
