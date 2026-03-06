// src/hooks/useFirestore.js
import { useState, useEffect } from 'react'
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, onSnapshot, query, where, orderBy,
  serverTimestamp, getDoc, getDocs
} from 'firebase/firestore'
import { db } from '../firebase'

// ── Appointments ──────────────────────────────────────────
export function useAppointments(branchId) {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!branchId) return
    const q = query(
      collection(db, 'appointments'),
      where('branch', '==', branchId),
      orderBy('createdAt', 'desc')
    )
    const unsub = onSnapshot(q, snap => {
      setAppointments(snap.docs.map(d => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsub
  }, [branchId])

  return { appointments, loading }
}

export async function addAppointment(data) {
  return addDoc(collection(db, 'appointments'), {
    ...data,
    status: 'pending',
    createdAt: serverTimestamp()
  })
}

export async function updateAppointmentStatus(id, status) {
  return updateDoc(doc(db, 'appointments', id), { status, updatedAt: serverTimestamp() })
}

export async function deleteAppointment(id) {
  return deleteDoc(doc(db, 'appointments', id))
}

// ── Patients ──────────────────────────────────────────────
export function usePatients(branchId) {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!branchId) return
    const q = query(
      collection(db, 'patients'),
      where('branch', '==', branchId),
      orderBy('createdAt', 'desc')
    )
    const unsub = onSnapshot(q, snap => {
      setPatients(snap.docs.map(d => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsub
  }, [branchId])

  return { patients, loading }
}

export async function addPatient(data) {
  return addDoc(collection(db, 'patients'), {
    ...data,
    createdAt: serverTimestamp()
  })
}

export async function updatePatient(id, data) {
  return updateDoc(doc(db, 'patients', id), { ...data, updatedAt: serverTimestamp() })
}

// ── Analytics helpers ────────────────────────────────────
export async function getBranchStats(branchId) {
  const apptSnap = await getDocs(query(collection(db, 'appointments'), where('branch', '==', branchId)))
  const patSnap = await getDocs(query(collection(db, 'patients'), where('branch', '==', branchId)))

  const appts = apptSnap.docs.map(d => d.data())
  const today = new Date().toISOString().split('T')[0]

  return {
    total: appts.length,
    today: appts.filter(a => a.date === today).length,
    pending: appts.filter(a => a.status === 'pending').length,
    confirmed: appts.filter(a => a.status === 'confirmed').length,
    completed: appts.filter(a => a.status === 'completed').length,
    totalPatients: patSnap.size,
  }
}
