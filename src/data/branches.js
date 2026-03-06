// src/data/branches.js
export const BRANCHES = {
  kathmandu: {
    id: 'kathmandu',
    name: 'Kathmandu',
    shortName: 'KTM',
    subtitle: 'Global Eye Center Battisputali',
    color: '#1a56db',
    colorLight: '#eff6ff',
    colorBg: 'linear-gradient(135deg, #1a56db, #2563eb)',
    emoji: '🏙️',
    address: 'Battisputali-9, Kathmandu\nNext to Nepal SBI Bank',
    phone: '+977-01-4569050',
    mobile: '+977-9843393583',
    waNumber: '9779843393583',
    email: 'kathmandu@globaleyehospital.org',
    hours: { weekday: 'Sun–Fri: 11am – 7pm', saturday: 'Sat: Closed' },
    mapUrl: 'https://maps.google.com/?q=Battisputali+Kathmandu'
  },
  itahari: {
    id: 'itahari',
    name: 'Itahari',
    shortName: 'ITH',
    subtitle: '1st Digital Hospital of Eastern Nepal',
    color: '#0e7490',
    colorLight: '#ecfeff',
    colorBg: 'linear-gradient(135deg, #0e7490, #0891b2)',
    emoji: '🌄',
    address: 'Itahari-6, Dharan Road\nOpp. Nepal SBI Bank',
    phone: '+977-025-580280',
    mobile: '+977-9842564463',
    waNumber: '9779842564463',
    email: 'itahari@globaleyehospital.org',
    hours: { weekday: 'Sun–Fri: 8am – 8pm', saturday: 'Sat: 8am – 4pm' },
    mapUrl: 'https://maps.google.com/?q=Itahari+Sunsari+Nepal'
  },
  lalitpur: {
    id: 'lalitpur',
    name: 'Lalitpur',
    shortName: 'LAL',
    subtitle: 'Newest Branch — Now Open!',
    color: '#7c3aed',
    colorLight: '#f5f3ff',
    colorBg: 'linear-gradient(135deg, #7c3aed, #9333ea)',
    emoji: '🏔️',
    address: 'Tikhedewal Road, Lalitpur-14',
    phone: '+977-01-5913404',
    mobile: '+977-9766385800',
    waNumber: '9779766385800',
    email: 'lalitpur@globaleyehospital.org',
    hours: { weekday: 'Sun–Fri: 8am – 8pm', saturday: 'Sat: 8am – 4pm' },
    mapUrl: 'https://maps.google.com/?q=Tikhedewal+Lalitpur+Nepal'
  }
}

export const SERVICES = [
  { id: 'general', name: 'General Eye Exam', icon: '🔍', duration: 30 },
  { id: 'cataract', name: 'Cataract Consultation', icon: '🔬', duration: 45 },
  { id: 'oculoplasty', name: 'Oculoplasty / Eyelid Surgery', icon: '✨', duration: 60 },
  { id: 'lasik', name: 'LASIK Consultation', icon: '⚡', duration: 45 },
  { id: 'paediatric', name: 'Paediatric Ophthalmology', icon: '👶', duration: 30 },
  { id: 'retinal', name: 'Diabetic Retinal Laser', icon: '🩺', duration: 45 },
  { id: 'imaging', name: 'Ocular Imaging', icon: '🔭', duration: 30 },
  { id: 'optical', name: 'Optical / Spectacles', icon: '👓', duration: 20 },
  { id: 'cornea', name: 'Cornea Treatment', icon: '🌐', duration: 40 },
  { id: 'squint', name: 'Squint Treatment', icon: '👁️', duration: 30 },
]

export const APPOINTMENT_STATUS = {
  pending: { label: 'Pending', color: '#d97706', bg: '#fef3c7' },
  confirmed: { label: 'Confirmed', color: '#16a34a', bg: '#dcfce7' },
  completed: { label: 'Completed', color: '#2563eb', bg: '#dbeafe' },
  cancelled: { label: 'Cancelled', color: '#dc2626', bg: '#fee2e2' },
}
