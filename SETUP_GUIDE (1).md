# 🚀 Campus Hub - Complete Setup & Deployment Guide

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Firebase Configuration](#firebase-configuration)
3. [Feature Implementation](#feature-implementation)
4. [Testing](#testing)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Step 1: Initialize Node Project
```bash
# Create project directory
mkdir campus-hub
cd campus-hub

# Copy all provided files to this directory
# Then install dependencies
npm install
```

### Step 2: Verify Installation
```bash
# Check if all dependencies are installed
npm list

# Should show versions of:
# - react@19.0.0
# - react-dom@19.0.0
# - vite@5.0.0
# - tailwindcss@3.4.0
# - firebase@10.7.0
```

### Step 3: Start Development Server
```bash
npm run dev
```

**Expected Output:**
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### Step 4: Test the Application
1. Open http://localhost:3000 in your browser
2. Try logging in with:
   - Email: any email (e.g., student@college.edu)
   - Password: any password
   - Role: Select any role (Student, CR, Faculty, Admin)
3. Navigate through Dashboard, Events, and Notes sections

---

## Firebase Configuration

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "Campus Hub"
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Authentication
1. In Firebase console, go to "Authentication"
2. Click "Get started"
3. Enable "Email/Password" provider
4. Click "Save"

### Step 3: Create Firestore Database
1. Go to "Firestore Database"
2. Click "Create database"
3. Select location (closest to your region)
4. Start in "Production mode"
5. Click "Create"

### Step 4: Setup Storage
1. Go to "Storage"
2. Click "Get started"
3. Use default rules (update after testing)
4. Click "Done"

### Step 5: Get Firebase Config
1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click "Web" icon (</> symbol)
4. Register app as "Campus Hub Web"
5. Copy the Firebase config object

### Step 6: Setup Environment Variables
Create `.env.local` file in project root:
```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID
```

---

## Feature Implementation

### Module 4: Events & Hackathon Platform

#### Create Event Function
```javascript
// src/services/events.js
import { db, storage } from './firebase';
import { addDoc, collection } from 'firebase/firestore';
import { ref, uploadBytes } from 'firebase/storage';

export const createEvent = async (eventData, posterFile) => {
  try {
    let posterUrl = '';
    
    // Upload poster if provided
    if (posterFile) {
      const storageRef = ref(storage, `events/${Date.now()}_${posterFile.name}`);
      const snapshot = await uploadBytes(storageRef, posterFile);
      posterUrl = await getDownloadURL(snapshot.ref);
    }
    
    // Add event to Firestore
    const eventRef = await addDoc(collection(db, 'events'), {
      ...eventData,
      posterUrl,
      status: 'pending',
      rsvpCount: 0,
      interestedCount: 0,
      createdAt: new Date(),
      createdBy: auth.currentUser.uid
    });
    
    return eventRef.id;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};
```

#### RSVP System
```javascript
// src/services/events.js
export const rsvpEvent = async (eventId, status) => {
  const eventRef = doc(db, 'events', eventId);
  const userRef = doc(db, 'users', auth.currentUser.uid);
  
  await updateDoc(eventRef, {
    [`rsvps.${auth.currentUser.uid}`]: {
      status,
      timestamp: new Date()
    }
  });
};
```

#### Real-time Event Listener
```javascript
// src/hooks/useEvents.js
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../services/firebase';

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const q = query(collection(db, 'events'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsData);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, []);
  
  return { events, loading };
};
```

### Module 5: Notes & Study Material Repository

#### Upload Notes Function
```javascript
// src/services/notes.js
export const uploadNote = async (noteData, file) => {
  try {
    // Upload file to Storage
    const fileName = `${noteData.department}/${noteData.semester}/${noteData.subject}/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `notes/${fileName}`);
    const snapshot = await uploadBytes(storageRef, file);
    const fileUrl = await getDownloadURL(snapshot.ref);
    
    // Create document in Firestore
    const noteRef = await addDoc(collection(db, 'notes'), {
      ...noteData,
      fileUrl,
      uploadedBy: auth.currentUser.uid,
      status: 'pending',
      downloads: 0,
      rating: 0,
      ratings: [],
      verifiedAt: null,
      createdAt: new Date()
    });
    
    return noteRef.id;
  } catch (error) {
    console.error('Error uploading note:', error);
    throw error;
  }
};
```

#### Search Notes
```javascript
// src/services/notes.js
export const searchNotes = async (searchTerm, filters) => {
  let q = collection(db, 'notes');
  let constraints = [];
  
  if (filters.subject) {
    constraints.push(where('subject', '==', filters.subject));
  }
  if (filters.semester) {
    constraints.push(where('semester', '==', filters.semester));
  }
  
  const queryRef = query(q, ...constraints);
  const snapshot = await getDocs(queryRef);
  
  return snapshot.docs
    .map(doc => ({ id: doc.id, ...doc.data() }))
    .filter(note => 
      note.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
};
```

---

## Testing

### Unit Tests Setup
```bash
npm install -D vitest @testing-library/react
```

### Example Test
```javascript
// src/services/__tests__/events.test.js
import { describe, it, expect } from 'vitest';
import { hasEventConflict } from '../events';

describe('Event Conflict Detection', () => {
  it('should detect overlapping events on same day', () => {
    const event1 = { date: '2024-03-20', time: '09:00' };
    const event2 = { date: '2024-03-20', time: '10:30' };
    
    expect(hasEventConflict(event1, event2)).toBe(true);
  });
  
  it('should not conflict if different days', () => {
    const event1 = { date: '2024-03-20', time: '09:00' };
    const event2 = { date: '2024-03-21', time: '09:00' };
    
    expect(hasEventConflict(event1, event2)).toBe(false);
  });
});
```

### Run Tests
```bash
npm run test
```

---

## Deployment

### Option 1: Vercel (Recommended)

#### Setup
```bash
npm i -g vercel
```

#### Deploy
```bash
# Navigate to project directory
cd campus-hub

# Deploy to Vercel
vercel

# Set environment variables when prompted
# Choose Vite as framework
# Accept defaults for build commands
```

#### Add Environment Variables in Vercel Dashboard
1. Go to Project Settings
2. Environment Variables
3. Add all VITE_* variables
4. Redeploy

### Option 2: Netlify

#### Setup
```bash
npm i -g netlify-cli
```

#### Build
```bash
npm run build
```

#### Deploy
```bash
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

#### Setup
1. Add to `vite.config.js`:
```javascript
export default {
  base: '/campus-hub/',
  // ... rest of config
}
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Install gh-pages:
```bash
npm i -D gh-pages
```

#### Deploy
```bash
npm run deploy
```

### Option 4: Docker

#### Create Dockerfile
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

#### Build and Run
```bash
docker build -t campus-hub .
docker run -p 3000:3000 campus-hub
```

---

## Firebase Security Rules

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Events collection
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.createdBy 
                       || request.auth.token.admin == true;
      allow delete: if request.auth.uid == resource.data.createdBy 
                       || request.auth.token.admin == true;
    }
    
    // Notes collection
    match /notes/{noteId} {
      allow read: if request.auth != null && resource.data.status == 'verified';
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.uploadedBy 
                       || request.auth.token.admin == true;
      allow delete: if request.auth.uid == resource.data.uploadedBy 
                       || request.auth.token.admin == true;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Events posters
    match /events/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null 
                   && request.resource.size < 5 * 1024 * 1024;
    }
    
    // Notes files
    match /notes/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null 
                   && request.resource.size < 50 * 1024 * 1024;
    }
  }
}
```

---

## Troubleshooting

### Issue: `npm install` fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution:**
```bash
# Use different port
npm run dev -- --port 3001
```

### Issue: Firebase connection fails
**Solution:**
1. Verify `.env.local` has correct credentials
2. Check Firebase project is active
3. Ensure security rules allow your auth
4. Check browser console for specific errors

### Issue: CSS not loading
**Solution:**
```bash
# Rebuild Tailwind cache
npx tailwindcss -i ./index.css -o ./output.css

# Clear browser cache (Ctrl+Shift+Delete)
```

### Issue: Build fails
**Solution:**
```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Rebuild
npm run build
```

---

## Performance Tips

### Code Splitting
```javascript
// Use React.lazy for components
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
```

### Image Optimization
```javascript
// Use picture element for responsive images
<picture>
  <source media="(min-width: 1024px)" srcSet="image-lg.webp" />
  <source media="(min-width: 640px)" srcSet="image-md.webp" />
  <img src="image-sm.webp" alt="description" />
</picture>
```

### PWA Setup
Add to `vite.config.js`:
```javascript
import { VitePWA } from 'vite-plugin-pwa'

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Campus Hub',
        short_name: 'Campus',
        theme_color: '#0ea5e9'
      }
    })
  ]
}
```

---

## Support & Resources

- **Firebase Docs**: https://firebase.google.com/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Vite Guide**: https://vitejs.dev

---

## Next Steps

1. ✅ Local development complete
2. ⬜ Firebase integration
3. ⬜ Extend with more modules
4. ⬜ Add testing
5. ⬜ Deploy to production
6. ⬜ Set up monitoring
7. ⬜ Plan CI/CD pipeline

**Happy coding! 🚀**
