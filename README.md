# TRUVERA - Verified Skill Platform

TRUVERA is a professional platform designed to bridge the gap between education and employment. It provides students with verified production tasks and companies with a vetted talent pool based on actual deliverables.

## 🚀 Key Features

- **🎯 Three-Way Onboarding**: Tailored experiences for Coding Students, Non-Coding Professionals, and Hiring Companies
- **📚 Dual Learning Paths**: "Code from Scratch" (Video lectures & roadmap) vs "Real World Problems" (Direct tasks & missions)
- **💻 Smart Workspace**: Integrated code editor with live requirements, notes, hints, and verification feedback
- **🤖 AI Resume Builder**: Automatically compiles completed tasks into a professional, verifiable portfolio with manual editing capabilities
- **🏢 Company Command Center**: Advanced filtering including "Project Verified" status and AI-powered "Smart Matches" for open roles
- **📊 Progress Tracking**: Real-time progress bars, streaks, points, and completion statistics
- **🎨 Modern UI/UX**: Beautiful blue, white, and dark navy theme with smooth animations
- **🔐 Role-Based Navigation**: Secure routing based on user roles (Student, Company, Non-Coding)
- **✅ Verification System**: Skills are authenticated through platform tasks rather than just resumes

## 🎨 Color Palette
- **Primary Navy**: `#0A192F`
- **Dark Navy**: `#112240`
- **Trust Blue**: `#3B82F6`
- **Light Blue**: `#60A5FA`
- **Light Slate**: `#F8FAFC`
- **Pure White**: `#FFFFFF`

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router DOM, Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API
- **Code Editor**: Monaco Editor Integration
- **Forms**: React Hook Form with Yup validation
- **Charts**: Recharts for analytics
- **API**: Axios for backend communication

## 📋 Prerequisites

- `Node.js` (v16 or higher)
- `npm` (v8 or higher)

## 🚀 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Enter the project directory:
   ```bash
   cd TRUVERA
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## 🏃‍♂️ How to Run

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser to:
   `http://localhost:3000`

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🎯 Working with the Application

### **For Students:**
1. **Complete Onboarding** → Select "Coding Student" role
2. **Login with any credentials** → Use email: `student@example.com`, password: `password123`
3. **Navigate Career Path** → View progress and choose learning path
4. **Complete Tasks** → Go to "Missions & Tasks" → Select a task → Complete in Workspace
5. **Build Resume** → View completed tasks in Resume Builder → Add manual experience

### **For Companies:**
1. **Complete Onboarding** → Select "Hiring Company" role  
2. **Login with any credentials** → Use email: `company@example.com`, password: `password123`
3. **Browse Candidates** → Filter by role, experience, skills
4. **View Profiles** → Click "View" on any candidate to see verified resume
5. **Shortlist & Export** → Add candidates to shortlist → Download CSV

### **For Non-Coding Professionals:**
1. **Complete Onboarding** → Select "Non-Coding Career" role
2. **Choose Career Path** → Project Management, Product Management, Technical Sales, or DevOps
3. **Complete Tasks** → Work on role-specific practical assignments
4. **Track Progress** → Monitor completion and skill development

### **Key Features:**
- **🔗 Connected Flow**: Tasks completed in Workspace automatically appear in Resume
- **📊 Real-time Progress**: All progress is tracked and displayed across pages
- **🤖 Smart Matching**: Companies get AI-powered candidate recommendations
- **✅ Verification System**: Skills are verified through completed tasks, not just claims

## 📁 Project Structure

```
src/
├── components/
│   └── Navbar.js              # Navigation component
├── context/
│   └── AppContext.js          # Global state management
├── pages/
│   ├── Landing.js             # Entry landing page
│   ├── OnboardingPage.js      # Role selection and query
│   ├── LoginPage.js           # Login with creative message
│   ├── StudentCareerPath.js   # Student dashboard
│   ├── CodeFromScratch.js     # Video lectures & roadmap
│   ├── MissionsAndTasks.js    # Task listings
│   ├── CodeWorkspace.js       # Code editor environment
│   ├── ResumeBuilder.js       # AI resume generator
│   ├── CompanyDashboard.js    # Hiring interface
│   ├── CompanyCandidateDetails.js # Candidate profiles
│   └── NonCodingCareer.js     # Non-coding paths
├── api/
│   └── index.js               # Mock API endpoints
├── App.js                     # Main app with routing
├── index.css                  # Theme and custom styles
└── index.js                   # App entry point
```

## 🔄 Logic Flow

### Student Path:
1. **Landing** → Click "Get Started"
2. **Onboarding** → See creative message, answer expectations, select "Coding Student"
3. **Login** → Enter credentials with creative messaging
4. **Career Path** → View progress, stats, and choose learning path
5. **Code from Scratch** → Video lectures, roadmap, module progression
6. **Missions & Tasks** → Real-world problems with difficulty levels
7. **Workspace** → Code editor with requirements, hints, and live preview
8. **Resume Builder** → AI-generated resume with manual editing options

### Company Path:
1. **Onboarding** → Select "Hiring Company"
2. **Login** → Company credentials
3. **Dashboard** → Define requirements, filter candidates
4. **Smart Matches** → AI-powered candidate recommendations
5. **Candidate Details** → View verified resumes and project history
6. **Export** → Download shortlisted candidates

### Non-Coding Path:
1. **Onboarding** → Select "Non-Coding Career"
2. **Career Selection** → Choose from Project Management, Product Management, Technical Sales, or DevOps
3. **Tasks** → Complete role-specific practical tasks
4. **Workspace** → Document editor and task management

## 🎯 Key Features in Detail

### Student Dashboard
- **Progress Tracking**: Visual progress bars and completion percentages
- **Today's Focus**: Personalized learning recommendations
- **Statistics**: Completed tasks, pending tasks, streaks, and last active time
- **Quick Navigation**: Easy access to all learning paths

### Code Workspace
- **Split-screen Interface**: Code editor on one side, requirements on the other
- **Live Preview**: Real-time code execution and output
- **Hints System**: Contextual hints and guidance
- **Multiple Tabs**: Code, Notes, and Preview tabs for organized workflow

### Resume Builder
- **AI Generation**: Automatically creates resume from completed tasks
- **Manual Editing**: Add custom projects, certificates, and achievements
- **Section Management**: Edit personal info, summary, skills, and education
- **Download Feature**: Export resume as PDF

### Company Dashboard
- **Advanced Filtering**: Filter by role, experience, and project completion
- **Smart Matching**: AI-powered candidate recommendations
- **Verification System**: See verified projects and completion status
- **Export Functionality**: Download shortlisted candidates as CSV

## 🔧 Development Notes

- Uses React Context for global state management
- Implements responsive design with Tailwind CSS
- Features smooth animations with Framer Motion
- Includes mock API for development and testing
- Ready for backend integration with real API endpoints

## � Troubleshooting

### **Common Issues:**

1. **"npm run dev doesn't work"**
   - ✅ Use `npm start` instead (this is a Create React App project)

2. **"Port 3000 already in use"**
   - ✅ Stop existing Node processes: `taskkill /F /IM node.exe` (Windows)
   - ✅ Then run `npm start` again

3. **"Login not working"**
   - ✅ Make sure you complete onboarding first to select a role
   - ✅ Use any email/password combination for testing
   - ✅ Check browser console for error messages

4. **"Tasks not appearing in resume"**
   - ✅ Complete a task in the workspace by clicking "Run Code"
   - ✅ Wait for the success message with score
   - ✅ Refresh the Resume Builder page

5. **"Navigation not working"**
   - ✅ Check that you've selected a role in onboarding
   - ✅ Use the browser back button if needed
   - ✅ Clear browser cache and refresh

### **Getting Help:**
- Check the browser console (F12) for error messages
- Ensure all dependencies are installed: `npm install`
- Restart the development server if issues persist

## �📝 Future Enhancements

- Real backend API integration
- User authentication with JWT
- Real-time collaboration features
- Advanced analytics dashboard
- Mobile app development
- Integration with development platforms (GitHub, GitLab)

---

**TRUVERA** - Transforming education into employment opportunities through verified skills and real-world experience.
#   T R U V E R A  
 