# University Vehicle Reservation Management System

## Overview
A modern, multi-role dashboard system for managing university vehicle reservations with a clean, professional design.

## User Roles

### 1. Student (Fully Implemented)
**Sidebar Menu:**
- Vehicle Reservation Form
- Messages
- Previous Requests

**Features:**
- **Reservation Form**: Complete form with validation for vehicle type, date, time, destination, and purpose
- **Messages**: Inbox-style layout with message preview and full content view
- **Previous Requests**: Comprehensive table with stats cards, filters, and expandable rows showing status (Approved/Pending/Rejected)
- **Account Details**: View personal and academic information
- **Edit Profile**: Editable form for updating contact information

### 2. Faculty Admin (Placeholder)
- Approval queue management
- Monthly analytics
- Upcoming reservations calendar
- Student management stats

### 3. University Deputy Registrar (Placeholder)
- University-wide vehicle management
- Faculty performance overview
- Vehicle utilization analytics
- System metrics dashboard

### 4. Faculty Deputy Registrar (Placeholder)
- Faculty-level operations
- Department breakdown
- Recent activity tracking
- Weekly schedule

### 5. Dean of Faculty (Placeholder)
- Executive overview
- Faculty performance metrics
- Strategic insights
- Top performers tracking

## Design System

### Color Palette
- **Primary**: Dark Blue (#1E3A8A) - Professional university aesthetic
- **Secondary**: Light Gray/White backgrounds
- **Accent Colors**:
  - Green (#10B981) - Approved status
  - Yellow (#F59E0B) - Pending status
  - Red (#EF4444) - Rejected status

### UI Components
- **Cards**: Rounded (8-12px radius) with soft shadows
- **Buttons**: Hover effects with scale (1.02) and enhanced shadows
- **Status Badges**: Color-coded with borders
- **Typography**: Clean, modern sans-serif
- **Gradients**: Used in headers and key UI elements

### Interactions
- Smooth page transitions with Motion animations
- Hover effects on all interactive elements
- Toast notifications for form submissions
- Expandable table rows
- Split-view message inbox

## Key Features

### Header
- User profile avatar (top-right)
- Notification icon with badge count
- Profile dropdown menu:
  - Account Details
  - Edit Profile
  - Sign Out

### Sidebar
- Fixed navigation
- Gradient background (blue)
- Role badge at bottom
- Active state highlighting

### Role Switcher (Demo)
- Fixed bottom-right corner
- Allows switching between all 5 roles
- Demonstrates multi-role system capability

## Technical Stack
- React with TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) for animations
- Shadcn/ui components
- Lucide React icons
- Sonner for toast notifications

## File Structure
```
/src/app/
├── App.tsx (Main entry with role switcher)
├── components/
│   ├── UniversityDashboard.tsx (Main dashboard container)
│   ├── UniversitySidebar.tsx (Navigation sidebar)
│   ├── UniversityHeader.tsx (Top header with profile)
│   ├── RoleSwitcher.tsx (Demo role switcher)
│   ├── student/ (Student-specific pages)
│   │   ├── StudentDashboard.tsx
│   │   ├── VehicleReservationForm.tsx
│   │   ├── MessagesPage.tsx
│   │   ├── PreviousRequestsPage.tsx
│   │   ├── AccountDetailsPage.tsx
│   │   ├── EditProfilePage.tsx
│   │   └── WelcomeBanner.tsx
│   └── roles/ (Other role dashboards)
│       ├── FacultyAdminDashboard.tsx
│       ├── UniversityDeputyDashboard.tsx
│       ├── FacultyDeputyDashboard.tsx
│       └── DeanDashboard.tsx
```

## Usage
1. The system starts with the Student role active
2. Use the Role Switcher (bottom-right) to demo different roles
3. Navigate using the sidebar menu
4. Click profile avatar to access Account Details or Edit Profile

## Future Enhancements
- Backend integration for data persistence
- Real-time notifications
- Calendar integration
- PDF report generation
- Vehicle availability tracking
- Advanced approval workflows
