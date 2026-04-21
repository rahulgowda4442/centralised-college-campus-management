import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Home, BookOpen, Settings, LogOut, Menu, X, Plus, Heart, MapPin, Clock, Users, Search, Filter, Download, Star, TrendingUp, MoreVertical, ChevronDown, Bell, Moon, Sun, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ============= STATE MANAGEMENT =============
const useAppStore = () => {
  const [auth, setAuth] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  
  useEffect(() => {
    const stored = localStorage.getItem('campus_hub_user');
    if (stored) setAuth(JSON.parse(stored));
    setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);
  
  const login = (email, password, role) => {
    const user = { email, role, id: Math.random(), name: email.split('@')[0], dept: 'CSE' };
    setAuth(user);
    localStorage.setItem('campus_hub_user', JSON.stringify(user));
  };
  
  const logout = () => {
    setAuth(null);
    localStorage.removeItem('campus_hub_user');
  };
  
  return { auth, login, logout, darkMode, setDarkMode };
};

// ============= SAMPLE DATA =============
const SAMPLE_EVENTS = [
  {
    id: 1,
    title: 'TechFest 2024',
    description: 'Annual tech fest with hackathon, workshops, and competitions',
    venue: 'Main Auditorium',
    date: '2024-03-20',
    time: '09:00',
    organizer: 'Tech Club',
    type: 'hackathon',
    posterUrl: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    rsvpCount: 245,
    interestedCount: 450,
    status: 'verified',
    department: 'CSE'
  },
  {
    id: 2,
    title: 'Web Dev Workshop',
    description: 'Learn React, Node.js, and modern web development',
    venue: 'Lab 101',
    date: '2024-03-18',
    time: '14:00',
    organizer: 'Department',
    type: 'workshop',
    posterUrl: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    rsvpCount: 89,
    interestedCount: 156,
    status: 'verified',
    department: 'CSE'
  },
  {
    id: 3,
    title: 'AI/ML Bootcamp',
    description: 'Intensive bootcamp on AI and Machine Learning',
    venue: 'Online',
    date: '2024-03-25',
    time: '10:00',
    organizer: 'AI Club',
    type: 'workshop',
    posterUrl: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    rsvpCount: 312,
    interestedCount: 520,
    status: 'verified',
    department: 'CSE'
  }
];

const SAMPLE_NOTES = [
  {
    id: 1,
    title: 'Data Structures - Complete Guide',
    subject: 'DSA',
    semester: '3',
    department: 'CSE',
    type: 'notes',
    rating: 4.8,
    downloads: 1245,
    uploadedBy: 'student_1',
    verifiedBy: 'faculty_1',
    tags: ['algorithms', 'trees', 'graphs']
  },
  {
    id: 2,
    title: 'Database Management Systems',
    subject: 'DBMS',
    semester: '4',
    department: 'CSE',
    type: 'book',
    rating: 4.6,
    downloads: 892,
    uploadedBy: 'student_2',
    verifiedBy: 'faculty_1',
    tags: ['sql', 'normalization', 'transactions']
  },
  {
    id: 3,
    title: 'Previous Year Question Papers',
    subject: 'DSA',
    semester: '3',
    department: 'CSE',
    type: 'question-papers',
    rating: 4.9,
    downloads: 2103,
    uploadedBy: 'faculty_1',
    verifiedBy: 'admin',
    tags: ['exam', 'practice', 'solutions']
  }
];

const DEPARTMENTS = ['CSE', 'ECE', 'ME', 'CE', 'IT'];
const SEMESTERS = ['1', '2', '3', '4', '5', '6', '7', '8'];

// ============= COMPONENTS =============

const Navbar = ({ user, onLogout, darkMode, onThemeToggle, currentPage, onNavigate }) => (
  <motion.nav 
    className={`fixed top-0 w-full backdrop-blur-md border-b transition-colors ${
      darkMode 
        ? 'bg-gray-950/80 border-gray-800 text-white' 
        : 'bg-white/80 border-gray-200 text-gray-900'
    } z-40`}
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <motion.div 
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => onNavigate('dashboard')}
        whileHover={{ scale: 1.05 }}
      >
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
          <Calendar className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg">Campus Hub</span>
      </motion.div>

      <div className="hidden md:flex gap-6">
        {[
          { id: 'dashboard', icon: Home, label: 'Dashboard' },
          { id: 'events', icon: Calendar, label: 'Events' },
          { id: 'notes', icon: BookOpen, label: 'Notes' },
        ].map(nav => (
          <motion.button
            key={nav.id}
            onClick={() => onNavigate(nav.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
              currentPage === nav.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                : darkMode 
                  ? 'hover:bg-gray-800 text-gray-300' 
                  : 'hover:bg-gray-100'
            }`}
            whileHover={{ x: 2 }}
          >
            <nav.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{nav.label}</span>
          </motion.button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          onClick={onThemeToggle}
          className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
          }`}
          whileHover={{ scale: 1.1 }}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </motion.button>
        
        <motion.button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
          whileHover={{ scale: 1.02 }}
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium hidden md:inline">Logout</span>
        </motion.button>
      </div>
    </div>
  </motion.nav>
);

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('student@college.edu');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');

  const roles = [
    { id: 'student', label: 'Student', color: 'from-blue-500 to-cyan-500' },
    { id: 'cr', label: 'Class Rep', color: 'from-purple-500 to-pink-500' },
    { id: 'faculty', label: 'Faculty', color: 'from-orange-500 to-red-500' },
    { id: 'admin', label: 'Admin', color: 'from-green-500 to-emerald-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/20 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-full mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Campus Hub
            </h1>
            <p className="text-gray-600 dark:text-gray-400">College Management Platform</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-100">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="your@college.edu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900 dark:text-gray-100">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="••••••••"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3 text-gray-900 dark:text-gray-100">Select Role</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map(role => (
                  <motion.button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-lg font-medium text-sm transition-all ${
                      selectedRole === role.id
                        ? `bg-gradient-to-r ${role.color} text-white shadow-lg`
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {role.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              onClick={() => onLogin(email, password, selectedRole)}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Sign In
            </motion.button>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Demo: Any email/password works. Choose your role above.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Dashboard = ({ user, events, notes, darkMode }) => {
  const upcomingEvents = events.slice(0, 3);
  const trendingNotes = notes.sort((a, b) => b.downloads - a.downloads).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Welcome Banner */}
      <motion.div
        className={`rounded-2xl p-8 text-white overflow-hidden relative backdrop-blur-xl ${
          darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500'
        }`}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h2>
          <p className="text-white/80">Stay updated with latest events and study materials</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <motion.div
          className={`rounded-2xl p-6 ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Upcoming Events
          </h3>
          <div className="space-y-3">
            {upcomingEvents.map(event => (
              <div key={event.id} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                <h4 className="font-semibold">{event.title}</h4>
                <div className="flex items-center gap-4 text-sm mt-2 text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {event.venue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trending Notes */}
        <motion.div
          className={`rounded-2xl p-6 ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            Trending Notes
          </h3>
          <div className="space-y-3">
            {trendingNotes.map(note => (
              <div key={note.id} className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                <h4 className="font-semibold">{note.title}</h4>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>{note.downloads} downloads</span>
                  <span className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" /> {note.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Upcoming Events', value: events.length, icon: Calendar, color: 'from-blue-500 to-cyan-500' },
          { label: 'Study Materials', value: notes.length, icon: BookOpen, color: 'from-purple-500 to-pink-500' },
          { label: 'Total Downloads', value: notes.reduce((a, b) => a + b.downloads, 0), icon: Download, color: 'from-orange-500 to-red-500' },
          { label: 'Avg Rating', value: (notes.reduce((a, b) => a + b.rating, 0) / notes.length).toFixed(1), icon: Star, color: 'from-green-500 to-emerald-500' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className={`rounded-xl p-4 bg-gradient-to-br ${stat.color} text-white`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className="w-8 h-8 opacity-50" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const EventsPage = ({ events, darkMode, user }) => {
  const [view, setView] = useState('grid');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ type: 'all', dept: 'all' });

  const filtered = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filters.type === 'all' || e.type === filters.type) &&
    (filters.dept === 'all' || e.department === filters.dept)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header with Search */}
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Events & Hackathons</h2>
          {user.role === 'student' && (
            <motion.button
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              Create Event
            </motion.button>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 focus:border-blue-500' 
                  : 'bg-gray-50 border-gray-300 focus:border-blue-500'
              }`}
            />
          </div>

          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              darkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <option value="all">All Types</option>
            <option value="hackathon">Hackathon</option>
            <option value="workshop">Workshop</option>
          </select>

          <div className="flex gap-2">
            <motion.button
              onClick={() => setView('grid')}
              className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-blue-500 text-white' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
            >
              <Filter className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((event, idx) => (
          <motion.div
            key={event.id}
            onClick={() => setSelectedEvent(event)}
            className={`rounded-2xl overflow-hidden cursor-pointer group transition-all ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
          >
            <div 
              className="h-40 bg-gradient-to-br overflow-hidden relative"
              style={{ backgroundImage: event.posterUrl.includes('gradient') ? event.posterUrl : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all" />
              <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-gray-900 capitalize">
                {event.type}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{event.title}</h3>
              <p className={`text-sm mb-4 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {event.description}
              </p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>{event.date} at {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span>{event.rsvpCount} going • {event.interestedCount} interested</span>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  className="flex-1 px-4 py-2 bg-blue-500/20 text-blue-500 rounded-lg hover:bg-blue-500/30 transition-colors flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                >
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">Interested</span>
                </motion.button>
                <motion.button
                  className="flex-1 px-4 py-2 bg-purple-500/20 text-purple-500 rounded-lg hover:bg-purple-500/30 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  RSVP
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEvent(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className={`rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">{selectedEvent.title}</h3>
                  <button onClick={() => setSelectedEvent(null)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{selectedEvent.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold mb-1">Date & Time</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedEvent.date} at {selectedEvent.time}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-1">Venue</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedEvent.venue}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Attendees</p>
                    <div className="flex gap-4">
                      <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded-lg text-sm">
                        {selectedEvent.rsvpCount} Going
                      </div>
                      <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-lg text-sm">
                        {selectedEvent.interestedCount} Interested
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const NotesPage = ({ notes, darkMode, user }) => {
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ subject: 'all', semester: 'all', type: 'all' });

  const filtered = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filters.subject === 'all' || n.subject === filters.subject) &&
    (filters.semester === 'all' || n.semester === filters.semester) &&
    (filters.type === 'all' || n.type === filters.type)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Study Materials Repository</h2>
          {user.role === 'student' && (
            <motion.button
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              Upload Material
            </motion.button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 focus:border-orange-500' 
                  : 'bg-gray-50 border-gray-300 focus:border-orange-500'
              }`}
            />
          </div>

          <select
            value={filters.semester}
            onChange={(e) => setFilters({ ...filters, semester: e.target.value })}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              darkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <option value="all">All Semesters</option>
            {SEMESTERS.map(sem => <option key={sem} value={sem}>Sem {sem}</option>)}
          </select>

          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              darkMode 
                ? 'bg-gray-700 border-gray-600' 
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <option value="all">All Types</option>
            <option value="notes">Notes</option>
            <option value="book">Books</option>
            <option value="question-papers">Question Papers</option>
          </select>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((note, idx) => (
          <motion.div
            key={note.id}
            onClick={() => setSelectedNote(note)}
            className={`rounded-2xl p-6 cursor-pointer transition-all ${
              darkMode ? 'bg-gray-800 border border-gray-700 hover:border-orange-500' : 'bg-white border border-gray-200 hover:border-orange-500'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="bg-gradient-to-br from-orange-500 to-pink-500 p-3 rounded-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                note.type === 'notes' ? 'bg-blue-500/20 text-blue-500' :
                note.type === 'book' ? 'bg-purple-500/20 text-purple-500' :
                'bg-green-500/20 text-green-500'
              }`}>
                {note.type.replace('-', ' ')}
              </span>
            </div>

            <h3 className="font-bold text-lg mb-2 line-clamp-2">{note.title}</h3>
            
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{note.subject} • Sem {note.semester}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{note.rating}</span>
                </div>
                <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Download className="w-4 h-4" /> {note.downloads}
                </span>
              </div>
            </div>

            <motion.button
              className="w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Download
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Note Detail Modal */}
      <AnimatePresence>
        {selectedNote && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedNote(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className={`rounded-2xl max-w-2xl w-full ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">{selectedNote.title}</h3>
                  <button onClick={() => setSelectedNote(null)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold mb-1">Subject</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedNote.subject}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-1">Semester</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Semester {selectedNote.semester}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-1">Type</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedNote.type}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-1">Downloads</p>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>{selectedNote.downloads}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedNote.tags.map(tag => (
                        <span key={tag} className={`px-3 py-1 rounded-full text-xs ${
                          darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                        }`}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    className="w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-4 h-4" />
                    Download Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ============= MAIN APP =============
export default function App() {
  const { auth, login, logout, darkMode, setDarkMode } = useAppStore();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!auth) {
    return <LoginPage onLogin={login} />;
  }

  return (
    <div className={`${darkMode ? 'dark bg-gray-950' : 'bg-gray-50'} min-h-screen transition-colors`}>
      <Navbar 
        user={auth} 
        onLogout={logout} 
        darkMode={darkMode} 
        onThemeToggle={() => setDarkMode(!darkMode)}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      <main className="pt-24 pb-12 max-w-7xl mx-auto px-4">
        {currentPage === 'dashboard' && <Dashboard user={auth} events={SAMPLE_EVENTS} notes={SAMPLE_NOTES} darkMode={darkMode} />}
        {currentPage === 'events' && <EventsPage events={SAMPLE_EVENTS} darkMode={darkMode} user={auth} />}
        {currentPage === 'notes' && <NotesPage notes={SAMPLE_NOTES} darkMode={darkMode} user={auth} />}
      </main>
    </div>
  );
}
