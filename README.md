# 🏥 Global Eye Hospital — React + Firebase App

## Complete Full-Stack Setup Guide

---

## 📁 Project Structure

```
src/
├── components/
│   └── AppointmentModal.jsx     ← Booking form (saves to Firebase)
├── context/
│   └── AuthContext.jsx          ← Firebase Auth (branch login)
├── data/
│   └── branches.js              ← Branch info, services, constants
├── hooks/
│   └── useFirestore.js          ← All Firebase DB operations
├── pages/
│   ├── HomePage.jsx             ← Full public website
│   ├── HomePage.module.css      ← All styles
│   ├── LoginPage.jsx            ← Staff login
│   └── admin/
│       ├── DashboardLayout.jsx  ← Sidebar layout
│       ├── DashboardHome.jsx    ← Overview + stats
│       ├── AppointmentsPage.jsx ← Full CRUD appointments
│       ├── PatientsPage.jsx     ← Patient records
│       └── AnalyticsPage.jsx    ← Charts & analytics
├── firebase.js                  ← ⚠️ Add your config here
├── App.jsx                      ← Routes
└── main.jsx                     ← Entry point
```

---

## 🚀 Step 1: Install & Run

```bash
npm install
npm run dev
```

---

## 🔥 Step 2: Set Up Firebase

### 2a. Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click **Add project** → Name it `global-eye-hospital`
3. Disable Google Analytics (optional) → Create project

### 2b. Enable Firestore
1. Left sidebar → **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (change to production rules later)
4. Select region: `asia-south1` (Mumbai, closest to Nepal)

### 2c. Enable Authentication
1. Left sidebar → **Authentication**
2. Click **Get started**
3. Under **Sign-in method**, enable **Email/Password**

### 2d. Get your config
1. Click the ⚙️ gear icon → **Project settings**
2. Under **Your apps**, click `</>` (Web)
3. Register app name → Copy the `firebaseConfig` object

### 2e. Paste config into src/firebase.js
Replace the placeholder values with your real values.

---

## 👤 Step 3: Create Staff Accounts

### In Firebase Console → Authentication → Add User:

| Email | Password | Branch |
|-------|----------|--------|
| kathmandu@globaleyehospital.org | YourPassword1 | kathmandu |
| itahari@globaleyehospital.org | YourPassword2 | itahari |
| lalitpur@globaleyehospital.org | YourPassword3 | lalitpur |

### Then in Firestore → Create collection `staff`:
For EACH user, create a document with the user's UID as the document ID:

```json
{
  "name": "Kathmandu Admin",
  "branch": "kathmandu",
  "role": "admin",
  "email": "kathmandu@globaleyehospital.org"
}
```
Repeat for itahari and lalitpur with their respective branches.

---

## 🗃️ Step 4: Firestore Collections

The app uses these collections (auto-created when first data is added):

### `appointments`
```json
{
  "name": "Ram Sharma",
  "phone": "+977 9841xxxxxx",
  "email": "ram@example.com",
  "age": "35",
  "branch": "kathmandu",
  "branchName": "Kathmandu",
  "service": "cataract",
  "serviceName": "Cataract Consultation",
  "date": "2025-03-15",
  "time": "11:00",
  "notes": "Right eye problem",
  "status": "pending",
  "createdAt": "timestamp"
}
```

### `patients`
```json
{
  "name": "Ram Sharma",
  "phone": "+977 9841xxxxxx",
  "email": "ram@example.com",
  "age": "35",
  "gender": "male",
  "address": "Kathmandu",
  "condition": "Cataract",
  "notes": "...",
  "branch": "kathmandu",
  "branchName": "Kathmandu",
  "createdAt": "timestamp"
}
```

### `staff`
```json
{
  "name": "Branch Staff Name",
  "branch": "kathmandu",
  "role": "admin",
  "email": "staff@globaleyehospital.org"
}
```

---

## 🔒 Step 5: Firestore Security Rules (Production)

In Firebase Console → Firestore → Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public can create appointments (from website)
    match /appointments/{id} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    // Only authenticated staff can access patients
    match /patients/{id} {
      allow read, write: if request.auth != null;
    }
    // Staff can read their own profile
    match /staff/{uid} {
      allow read: if request.auth.uid == uid;
    }
  }
}
```

---

## 🌐 Step 6: Deploy

### Option A: Vercel (Recommended, Free)
```bash
npm install -g vercel
vercel
```

### Option B: Netlify
```bash
npm run build
# Upload the dist/ folder to netlify.com/drop
```

### Option C: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

---

## 📱 Features Summary

### Public Website (/)
- Hero section with branch info
- 8 specialties listed
- 3 branch cards with WhatsApp/Call/Email
- Appointment booking form → saves to Firebase
- Patient testimonials
- Contact section
- Floating WhatsApp/Call/Email buttons

### Admin Dashboard (/admin)
- Branch-specific login (each staff sees only their branch)
- **Dashboard**: Today's appointments, recent bookings, quick stats
- **Appointments**: Full CRUD, status updates, search/filter, WhatsApp patients
- **Patients**: Add/view patient records, search, contact directly
- **Analytics**: Charts for trends, services, status breakdown, demographics

---

## 🆘 Support

For setup help, contact your developer or refer to:
- Firebase Docs: https://firebase.google.com/docs
- React Router: https://reactrouter.com
- Recharts: https://recharts.org
