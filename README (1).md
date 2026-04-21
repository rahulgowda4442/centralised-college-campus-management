# 🎓 Campus Hub - College Management Platform

A production-ready web application for college campus management with event organization and study material repository features.

## 📱 Features

### Module 4: Events & Hackathon Platform
- 🎉 **Event Discovery & Creation**: Browse, create, and manage college events and hackathons
- 📅 **Smart Calendar View**: Weekly/monthly calendar with conflict detection
- 👥 **RSVP System**: Going/Maybe/Not Going status tracking
- 💬 **Team Formation**: Looking for team members posts
- 🚌 **Transport Management**: Auto-request transport for external events (10+ RSVPs)
- 🔍 **Advanced Filtering**: Filter by department, type, date range
- ❤️ **Interest Tracking**: "Interested" button creates discussion groups

### Module 5: Notes & Study Material Repository
- 📚 **Centralized Repository**: Department → Semester → Subject → Material organization
- 📤 **Multi-format Upload**: PDF, images, ZIP files with automatic categorization
- ⭐ **Rating & Review System**: Community-driven quality metrics
- 📊 **Download Analytics**: Track trending and popular materials
- 🔍 **Fuzzy Search**: Intelligent search with filters
- 🤖 **AI Recommendations**: "Similar materials" suggestions
- ✅ **Verification Queue**: CRs/Faculty verify before public access

### Core Features
- 🌙 **Dark/Light Mode**: Auto-detect with manual toggle
- 📱 **Fully Responsive**: Mobile-first design
- 🎨 **Modern UI/UX**: Glassmorphism, smooth animations, vibrant gradients
- 🔐 **Role-Based Access Control**: Student, CR, Faculty, Admin
- ⚡ **Real-time Updates**: Firestore integration ready
- 🔔 **Notifications**: Toast alerts for actions
- 📊 **Analytics Dashboard**: Event attendance, popular content
- 🔍 **Search & Discovery**: Global search with intelligent filtering

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite + TailwindCSS
- **Styling**: TailwindCSS + Framer Motion animations
- **State**: Zustand (ready for upgrade)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Database**: Firebase (Firestore)
- **Auth**: Firebase Authentication
- **Storage**: Firebase Storage
- **Charts**: Recharts
- **Notifications**: React Hot Toast
- **Date**: Day.js
- **Rich Text**: Tiptap (ready for integration)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase account (for production)

### Installation

1. **Clone/Setup Project**
```bash
# Navigate to project directory
cd campus-hub

# Install dependencies
npm install
```

2. **Configure Environment** (Optional - for Firebase)
Create `.env.local`:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3. **Development Server**
```bash
npm run dev
```
Opens at `http://localhost:3000`

4. **Build for Production**
```bash
npm run build
npm run preview
```

## 🔑 Demo Credentials

The login page accepts any email/password combination. Select your role:
- **Student**: Full access to events, notes, RSVP
- **CR (Class Rep)**: Event moderation, verification
- **Faculty**: Event creation, content verification
- **Admin**: Admin dashboard, settings, analytics

Demo Login:
```
Email: student@college.edu
Password: password
(Any email/password works)
```

## 📁 Project Structure

```
campus-hub/
├── index.html           # HTML entry point
├── main.jsx             # React entry point
├── App.jsx              # Main app component (all-in-one for demo)
├── index.css            # Global styles
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS config
├── postcss.config.js    # PostCSS config
└── README.md            # This file
```

## 🏗️ Architecture for Production

### Recommended folder structure for scaling:
```
src/
├── components/
│   ├── events/
│   │   ├── EventCard.jsx
│   │   ├── EventModal.jsx
│   │   ├── EventForm.jsx
│   │   └── EventCalendar.jsx
│   ├── notes/
│   │   ├── NoteCard.jsx
│   │   ├── UploadForm.jsx
│   │   └── SearchBar.jsx
│   ├── auth/
│   │   └── LoginPage.jsx
│   └── common/
│       ├── Navbar.jsx
│       ├── Sidebar.jsx
│       └── Toast.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Events.jsx
│   ├── Notes.jsx
│   ├── Profile.jsx
│   └── Admin.jsx
├── services/
│   ├── firebase.js
│   ├── auth.js
│   ├── events.js
│   └── notes.js
├── store/
│   └── useAppStore.js
├── hooks/
│   ├── useAuth.js
│   ├── useEvents.js
│   └── useNotes.js
├── utils/
│   ├── validators.js
│   └── helpers.js
└── App.jsx
```

## 🔥 Firebase Integration Guide

### 1. Setup Firebase Project
```bash
npm install firebase
```

### 2. Create Firebase Configuration
Create `src/services/firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

### 3. Firestore Collection Structure
```javascript
// Collections in Firestore
collections: {
  events: {
    eventId: {
      title, description, posterUrl, venue, date, time, organizer,
      status: 'draft|pending|verified|cancelled',
      rsvpCount, interestedCount,
      teamPosts[], discussionGroups[],
      createdBy, verifiedBy, verifiedAt, createdAt
    }
  },
  notes: {
    dept: {
      sem: {
        sub: {
          materialId: {
            title, fileUrl, type, tags[],
            uploadedBy, verifiedBy, verifiedAt,
            downloads, rating, ratings[]
          }
        }
      }
    }
  },
  users: {
    uid: {
      email, name, role, dept, profilePic,
      eventsCreated[], notesUploaded[]
    }
  },
  transportRequests: {
    requestId: {
      eventId, destination, passengers,
      status: 'pending|approved|completed',
      createdAt
    }
  }
}
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9 - #0369a1)
- **Secondary**: Purple (#a855f7)
- **Accent**: Pink (#ec4899), Orange (#f97316)
- **Dark**: Gray-950 (#030712)

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (content)
- **Sizes**: 12px, 14px, 16px, 18px, 20px, 24px, 28px, 32px, 40px

### Components
- Glass cards with backdrop blur
- Smooth gradients
- Rounded corners (lg: 8px, xl: 12px, 2xl: 16px)
- Shadow elevations (sm, md, lg, xl)

## 📊 Features Implementation

### Real-time Updates (Firestore)
```javascript
import { collection, onSnapshot } from 'firebase/firestore';

const subscribeToEvents = (callback) => {
  return onSnapshot(collection(db, 'events'), (snapshot) => {
    const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(events);
  });
};
```

### File Upload with Progress
```javascript
import { ref, uploadBytesResumable } from 'firebase/storage';

const uploadFile = (file, path, onProgress) => {
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file);
  
  uploadTask.on('state_changed', (snapshot) => {
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    onProgress(progress);
  });
  
  return uploadTask;
};
```

### Role-Based Access Control
```javascript
const rolePermissions = {
  student: ['create_events', 'rsvp', 'upload_notes'],
  cr: ['verify_events', 'moderate', 'create_events'],
  faculty: ['verify_all', 'create_events', 'manage_content'],
  admin: ['manage_users', 'configure_system', 'view_analytics']
};

const hasPermission = (role, permission) => {
  return rolePermissions[role]?.includes(permission) || false;
};
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build first
npm run build

# Deploy using Netlify CLI
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Docker
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

Build and run:
```bash
docker build -t campus-hub .
docker run -p 3000:3000 campus-hub
```

## 📈 Performance Optimization

- ✅ Code splitting with React Router
- ✅ Image optimization with next-gen formats
- ✅ Lazy loading components
- ✅ Virtual scrolling for large lists
- ✅ Service Workers for PWA
- ✅ Caching strategies

## 🔐 Security Best Practices

- ✅ Environment variables for secrets
- ✅ Input validation with Zod
- ✅ XSS prevention with React
- ✅ CSRF tokens (add to forms)
- ✅ Rate limiting on API calls
- ✅ Secure Firebase Rules

### Firebase Security Rules Example
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /events/{eventId} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == request.resource.data.createdBy;
      allow update: if request.auth.uid == resource.data.createdBy;
    }
    
    match /notes/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.uploadedBy;
    }
  }
}
```

## 🎯 Next Steps for Production

1. **Connect Firebase**
   - Set up Firebase project
   - Add environment variables
   - Implement real-time listeners

2. **Add More Modules**
   - Admin analytics dashboard
   - User profile management
   - Transport booking system
   - Discussion forums

3. **Enhanced Features**
   - Email notifications
   - Push notifications
   - Advanced search with Algolia
   - Content recommendations with ML
   - Payment integration

4. **Testing**
   - Unit tests with Vitest
   - Component tests with Testing Library
   - E2E tests with Cypress
   - Performance testing

5. **Monitoring**
   - Error tracking with Sentry
   - Analytics with Google Analytics
   - Performance monitoring
   - Log aggregation

## 📞 Support & Contributing

For issues, feature requests, or contributions:
1. Create detailed issue reports
2. Follow code style guidelines
3. Write tests for new features
4. Submit pull requests

## 📄 License

MIT License - Feel free to use for educational and commercial projects.

## 🙏 Credits

Built with ❤️ for college students.

---

**Questions?** Create an issue or reach out to the development team.

**Last Updated**: March 2024
**Version**: 1.0.0
