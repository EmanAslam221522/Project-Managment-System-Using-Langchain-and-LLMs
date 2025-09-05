# 🚀 AI-Powered Project Management System (PMS)

A complete full-stack, AI-powered Project Management System built with React frontend and FastAPI backend, featuring LangChain integration with Gemini, Grok, and OpenAI APIs for intelligent project management.

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://python.org)
[![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688.svg)](https://fastapi.tiangolo.com)
[![LangChain](https://img.shields.io/badge/LangChain-0.1+-1c3c3c.svg)](https://langchain.com)

## 🚀 Features

### Core Functionality
- **Project Management**: Create, read, update, and delete projects
- **Progress Tracking**: Visual progress bars and percentage tracking
- **Due Date Alerts**: In-app notifications for overdue and due-soon projects
- **Role-based Access**: Separate admin and user panels with different permissions
- **Export Functionality**: Download project reports as PDF files

### Dashboard Features
- **Statistics Overview**: Total, ongoing, completed, and overdue project counts
- **Smart Filtering**: Filter by status, search by name/description
- **Sorting Options**: Sort by due date, name, progress, or priority
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Project Details
- Project name, description, start date, due date
- Status tracking (pending, ongoing, completed)
- Priority levels (low, medium, high)
- Progress percentage with visual indicators
- Assignee information
- Real-time notifications

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** with custom component library
- **Zustand** for state management with persistence
- **Lucide React** for icons
- **jsPDF** with autoTable for PDF export
- **date-fns** for date handling
- **react-hot-toast** for notifications

### Backend
- **FastAPI** for REST API
- **SQLAlchemy** with SQLite database
- **LangChain** for AI integration
- **Google Gemini API** for AI-powered insights
- **Grok API** for additional AI suggestions
- **OpenAI API** for enhanced AI capabilities
- **JWT** for authentication
- **Pydantic** for data validation

### AI Features
- **Project Planning**: AI-generated project breakdowns and timelines
- **Task Suggestions**: Smart task recommendations based on project context
- **Risk Assessment**: AI-powered risk analysis and mitigation strategies
- **Progress Analysis**: Intelligent progress tracking and insights
- **Smart Scheduling**: AI-optimized task scheduling and resource allocation

## 🚀 Quick Start

### Prerequisites
- **Python 3.8+** - [Download Python](https://python.org/downloads/)
- **Node.js 16+** - [Download Node.js](https://nodejs.org/downloads/)
- **Git** - [Download Git](https://git-scm.com/downloads)

### One-Command Setup

```bash
# Clone or navigate to the project
cd /home/eman-aslam/Documents/PMS

# Run the automated setup script
./setup.sh
```

This will:
- ✅ Create Python virtual environment
- ✅ Install all dependencies
- ✅ Set up configuration files
- ✅ Make scripts executable

### Manual Setup (Alternative)

If you prefer manual setup:

1. **Set up Python environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r backend/requirements.txt
   ```

2. **Set up Node.js environment**:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Configure API keys**:
   Edit `backend/.env` and add your API keys:
   ```env
   GEMINI_API_KEY=your_actual_gemini_key
   GROK_API_KEY=your_actual_grok_key
   OPENAI_API_KEY=your_actual_openai_key
   ```

### 🎯 Running the Application

1. **Start Backend** (Terminal 1):
   ```bash
   ./start_backend.sh
   ```
   - Backend: http://localhost:8000
   - API Docs: http://localhost:8000/docs
   - Health Check: http://localhost:8000/health

2. **Start Frontend** (Terminal 2):
   ```bash
   ./start_frontend.sh
   ```
   - Frontend: http://localhost:3000

3. **Access the Application**:
   Open http://localhost:3000 in your browser

## 🔑 API Keys Setup

### Getting API Keys

1. **Google Gemini API**:
   - Visit: https://makersuite.google.com/app/apikey
   - Create a new API key
   - Copy the key to `backend/.env`

2. **OpenAI API**:
   - Visit: https://platform.openai.com/api-keys
   - Create a new API key
   - Copy the key to `backend/.env`

3. **Grok API** (Optional):
   - Visit: https://x.ai/ (when available)
   - Create a new API key
   - Copy the key to `backend/.env`

### Environment Configuration

Edit `backend/.env`:
```env
# Replace with your actual API keys
GEMINI_API_KEY=your_actual_gemini_key_here
GROK_API_KEY=your_actual_grok_key_here
OPENAI_API_KEY=your_actual_openai_key_here

# Database (default SQLite)
DATABASE_URL=sqlite:///./pms.db

# JWT Secret (change in production)
JWT_SECRET_KEY=your_super_secret_jwt_key_here
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30

# App Settings
DEBUG=True
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:8000
```

## 🎯 Usage

### Admin Panel
- **Add Projects**: Click "Add Project" to create new projects
- **Edit Projects**: Click the edit icon on any project card
- **Delete Projects**: Click the delete icon (trash) on project cards
- **Export Reports**: Use "Export PDF" to download project reports
- **Manage All Projects**: View and manage all projects in the system

### User Panel
- **View Assigned Projects**: See projects assigned to you
- **Update Progress**: Click "Update Progress" to update project status
- **Mark Complete**: Complete projects when finished
- **View Notifications**: See alerts for due dates and project updates

### Project Management
1. **Create a Project**:
   - Fill in project name (required)
   - Add description
   - Set start and due dates
   - Choose priority level
   - Assign to team member

2. **Track Progress**:
   - Update progress percentage
   - Change project status
   - Mark as complete when done

3. **Monitor Deadlines**:
   - View overdue projects (red alerts)
   - Check due-soon projects (yellow alerts)
   - Get in-app notifications

## 🎨 UI Components

The system uses a custom component library built on Tailwind CSS:

- **Cards**: Clean project cards with hover effects
- **Buttons**: Consistent button styles with different variants
- **Forms**: Accessible form inputs with validation
- **Modals**: Overlay modals for forms and confirmations
- **Notifications**: Toast notifications and alert banners
- **Progress Bars**: Visual progress indicators

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Responsive grid layouts
- **Desktop**: Full-featured desktop experience
- **Touch Friendly**: Large touch targets for mobile

## 🔧 Configuration

### User Roles
- **Admin**: Full access to all features
- **User**: Limited to assigned projects and progress updates

### Data Storage
- **Local Storage**: Projects persist in browser local storage
- **No Backend Required**: Fully client-side application
- **Export Options**: PDF export for data backup

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   ```bash
   # Kill process on port 3000 (Frontend)
   sudo lsof -ti:3000 | xargs kill -9
   
   # Kill process on port 8000 (Backend)
   sudo lsof -ti:8000 | xargs kill -9
   ```

2. **Python Dependencies Issues**:
   ```bash
   # Recreate virtual environment
   rm -rf venv
   python3 -m venv venv
   source venv/bin/activate
   pip install -r backend/requirements.txt
   ```

3. **Node.js Dependencies Issues**:
   ```bash
   # Clear cache and reinstall
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   cd ..
   ```

4. **Backend Not Starting**:
   ```bash
   # Check if virtual environment is activated
   source venv/bin/activate
   
   # Check if all dependencies are installed
   pip list | grep fastapi
   
   # Start backend manually
   cd backend
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

5. **Frontend Not Starting**:
   ```bash
   # Check if dependencies are installed
   cd frontend
   npm list react
   
   # Start frontend manually
   npm run dev
   ```

6. **API Keys Not Working**:
   - Check if `backend/.env` file exists
   - Verify API keys are correct
   - Check if API keys have proper permissions
   - Look at backend logs for error messages

7. **Database Issues**:
   ```bash
   # Delete database and recreate
   rm -f backend/pms.db
   # Restart backend to recreate database
   ```

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### System Requirements
- **Python**: 3.8 or higher
- **Node.js**: 16 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 1GB free space

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please check the troubleshooting section or create an issue in the repository.

---

**Note**: This is a client-side application. All data is stored locally in your browser. For production use, consider adding a backend database for data persistence across devices.
# Project-Managment-System-Using-Langchain-and-LLMs
