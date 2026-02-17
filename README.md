# Job Notification Tracker

A premium SaaS web application for intelligent job discovery and tracking. Built with React, Vite, and the KodNest Premium Design System.

## 🎯 Overview

Job Notification Tracker helps job seekers discover and manage tech job opportunities with intelligent match scoring, daily digest generation, and comprehensive status tracking.

## ✨ Features

### Core Functionality
- **Intelligent Match Scoring** - Automatic job matching based on preferences (role keywords, location, mode, experience, skills)
- **Daily Digest Engine** - Generate personalized top 10 job recommendations delivered at 9AM
- **Status Tracking** - Track application status (Not Applied, Applied, Rejected, Selected)
- **Job Management** - Save jobs, filter by multiple criteria, and sort by relevance
- **Preference Management** - Configure job preferences with role keywords, locations, work mode, experience level, and skills

### Design & UX
- **Premium Design System** - KodNest Premium Build System with calm, intentional, coherent design
- **Responsive Layout** - Mobile-friendly with hamburger navigation
- **Clean UI** - Off-white background, deep red accents, serif headings, generous whitespace

### Quality Assurance
- **Built-in Test Checklist** - 10-item verification system ensuring all features work correctly
- **Ship Validation** - Project status tracking (Not Started → In Progress → Shipped)
- **Proof & Submission** - Artifact collection and final submission export

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3
- **Routing**: React Router DOM 6.28
- **Build Tool**: Vite 5.4
- **Styling**: CSS with Design Tokens
- **Storage**: localStorage (preferences, saved jobs, status, artifacts)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/slakshmi2312/job_notification_tracker.git
   cd job_notification_tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🚀 Usage

### Getting Started

1. **Set Preferences** (`/settings`)
   - Enter role keywords (e.g., "React, Frontend")
   - Select preferred locations (multi-select)
   - Choose work mode (Remote/Hybrid/Onsite)
   - Set experience level
   - Add skills
   - Configure minimum match score threshold

2. **Browse Jobs** (`/dashboard`)
   - View all jobs with match scores
   - Use filters: keyword, location, mode, experience, source, status
   - Sort by: Latest, Oldest, Match Score, Salary
   - Toggle "Show only jobs above my threshold"
   - Save jobs, change status, apply directly

3. **Manage Saved Jobs** (`/saved`)
   - View all saved jobs
   - Update status, unsave jobs

4. **Generate Digest** (`/digest`)
   - Click "Generate Today's 9AM Digest (Simulated)"
   - View top 10 jobs sorted by match score
   - Copy digest or create email draft
   - View recent status updates

5. **Test & Verify** (`/jt/07-test`)
   - Complete 10-item test checklist
   - Verify all features work correctly
   - Unlock Ship page when all tests pass

6. **Final Submission** (`/jt/proof`)
   - View step completion summary
   - Add artifact links (Lovable, GitHub, Deployed URL)
   - Copy final submission text
   - Monitor project status

## 📁 Project Structure

```
job-notification-tracker/
├── design-system/          # KodNest Premium Design System
│   ├── tokens.css         # Design tokens (colors, spacing, typography)
│   ├── base.css           # Base styles and typography
│   ├── layout.css         # Layout components
│   ├── components.css     # Reusable components
│   ├── states.css         # Error and empty states
│   └── index.css          # Main entry point
├── src/
│   ├── components/        # React components
│   │   ├── TopNav.jsx    # Navigation bar
│   │   ├── JobCard.jsx   # Job card component
│   │   ├── JobModal.jsx # Job detail modal
│   │   ├── FilterBar.jsx # Filter and sort controls
│   │   └── Toast.jsx     # Notification toast
│   ├── pages/             # Page components
│   │   ├── Home.jsx      # Landing page
│   │   ├── Dashboard.jsx # Main job listing
│   │   ├── Saved.jsx    # Saved jobs
│   │   ├── Digest.jsx   # Daily digest
│   │   ├── Settings.jsx  # Preferences
│   │   ├── Proof.jsx    # Proof placeholder
│   │   ├── ProofFinal.jsx # Final proof page
│   │   ├── Test.jsx     # Test checklist
│   │   └── Ship.jsx     # Ship page
│   ├── utils/            # Utility functions
│   │   ├── preferences.js    # Preference management
│   │   ├── matchScore.js     # Match scoring engine
│   │   ├── savedJobs.js      # Saved jobs storage
│   │   ├── jobStatus.js      # Status tracking
│   │   ├── digest.js         # Digest generation
│   │   ├── artifacts.js      # Artifact collection
│   │   ├── projectStatus.js  # Project status
│   │   └── testChecklist.js # Test checklist
│   ├── data/
│   │   └── jobs.js      # 60 realistic Indian tech jobs dataset
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   ├── index.css         # App-specific styles
│   └── nav.css           # Navigation styles
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## 🗺️ Routes

- `/` - Landing page
- `/dashboard` - Main job dashboard with filters and match scores
- `/saved` - Saved jobs management
- `/digest` - Daily digest generation
- `/settings` - User preferences configuration
- `/proof` - Proof placeholder page
- `/jt/proof` - Final proof and submission page
- `/jt/07-test` - Test checklist verification
- `/jt/08-ship` - Ship page (locked until all tests pass)

## 🎨 Design System

Built with **KodNest Premium Build System**:

- **Colors**: Off-white background (#F7F6F3), deep red accent (#8B0000), muted success/warning
- **Typography**: Serif headings (Georgia), clean sans-serif body (17px, line-height 1.65)
- **Spacing**: Consistent 8px scale (8, 16, 24, 40, 64px)
- **Components**: Calm, intentional design with subtle borders, no drop shadows
- **Interactions**: 180ms ease-in-out transitions

## 📊 Match Scoring Algorithm

Jobs are scored based on:

- **+25 points**: Role keyword appears in job title
- **+15 points**: Role keyword appears in job description
- **+15 points**: Job location matches preferred locations
- **+10 points**: Job mode matches preferred mode
- **+10 points**: Job experience matches user's experience level
- **+15 points**: Skills overlap between user and job
- **+5 points**: Posted within 2 days
- **+5 points**: Source is LinkedIn

Maximum score: 100 points

## 💾 Data Storage

All data is stored in browser localStorage:

- `jobTrackerPreferences` - User preferences
- `job-notification-tracker-saved` - Saved job IDs
- `jobTrackerStatus` - Job status tracking
- `jobTrackerStatusHistory` - Status change history
- `jobTrackerDigest_{YYYY-MM-DD}` - Daily digests
- `jobTrackerArtifacts` - Artifact links
- `jobTrackerTestChecklist` - Test checklist state

## 🧪 Testing

The app includes a built-in test checklist (`/jt/07-test`) with 10 verification items:

1. Preferences persist after refresh
2. Match score calculates correctly
3. "Show only matches" toggle works
4. Save job persists after refresh
5. Apply opens in new tab
6. Status update persists after refresh
7. Status filter works correctly
8. Digest generates top 10 by score
9. Digest persists for the day
10. No console errors on main pages

## 🚢 Deployment

### Prerequisites
- All 10 test checklist items checked
- All 3 artifact links provided (Lovable, GitHub, Deployed URL)

### Deploy to Vercel

1. Build the project: `npm run build`
2. Deploy `dist/` folder to Vercel
3. Configure environment variables if needed

### Deploy to Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy from GitHub or drag-and-drop `dist/` folder

## 📝 License

This project is private and proprietary.

## 👤 Author

**S Lakshmi**
- GitHub: [@slakshmi2312](https://github.com/slakshmi2312)
- Repository: [job_notification_tracker](https://github.com/slakshmi2312/job_notification_tracker)

## 🙏 Acknowledgments

- Built with React and Vite
- Design system: KodNest Premium Build System
- Job data: Realistic Indian tech job listings

---

**Status**: ✅ Shipped - All tests passed, artifacts collected, ready for deployment.
