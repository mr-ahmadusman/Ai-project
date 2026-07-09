import { Switch, Route } from "wouter";
import { ProtectedRoute } from "./ProtectedRoute";
import NotFound from "../pages/not-found";

// Public Pages
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Pricing from "../pages/public/Pricing";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";

// User Pages
import Dashboard from "../pages/user/Dashboard";
import ResumeAnalyzer from "../pages/user/ResumeAnalyzer";
import ResumeBuilder from "../pages/user/ResumeBuilder";
import MockInterview from "../pages/user/MockInterview";
import CoverLetter from "../pages/user/CoverLetter";
import SkillGap from "../pages/user/SkillGap";
import Profile from "../pages/user/Profile";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageJobRoles from "../pages/admin/ManageJobRoles";
import Analytics from "../pages/admin/Analytics";

export function AppRoutes() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* User Dashboard Routes */}
      <Route path="/dashboard">
        <ProtectedRoute allowedRoles={['user']}>
          <Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/resume-analyzer">
        <ProtectedRoute allowedRoles={['user']}>
          <ResumeAnalyzer />
        </ProtectedRoute>
      </Route>
      <Route path="/resume-builder">
        <ProtectedRoute allowedRoles={['user']}>
          <ResumeBuilder />
        </ProtectedRoute>
      </Route>
      <Route path="/mock-interview">
        <ProtectedRoute allowedRoles={['user']}>
          <MockInterview />
        </ProtectedRoute>
      </Route>
      <Route path="/cover-letter">
        <ProtectedRoute allowedRoles={['user']}>
          <CoverLetter />
        </ProtectedRoute>
      </Route>
      <Route path="/skill-gap">
        <ProtectedRoute allowedRoles={['user']}>
          <SkillGap />
        </ProtectedRoute>
      </Route>
      <Route path="/profile">
        <ProtectedRoute allowedRoles={['user']}>
          <Profile />
        </ProtectedRoute>
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin/dashboard">
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/users">
        <ProtectedRoute allowedRoles={['admin']}>
          <ManageUsers />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/job-roles">
        <ProtectedRoute allowedRoles={['admin']}>
          <ManageJobRoles />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/analytics">
        <ProtectedRoute allowedRoles={['admin']}>
          <Analytics />
        </ProtectedRoute>
      </Route>

      {/* 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}
