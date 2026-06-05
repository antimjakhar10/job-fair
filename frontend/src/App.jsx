import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import TermsAndConditions from "./pages/TermsAndConditions";
import RegistrationForm from "./pages/RegistrationForm";
import CourseEnquiries from "./pages/CourseEnquiries";
import CompanyLogosAdmin from "./pages/CompanyLogosAdmin";

import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import BlogAdmin from "./pages/BlogAdmin";

import AdminJobs from "./pages/AdminJobs";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import JobApplicationsAdmin from "./pages/JobApplicationsAdmin";
import AdminUsers from "./pages/AdminUsers";

import { UserAuthProvider } from "./context/UserAuthContext";
import UserProtectedRoute from "./components/UserProtectedRoute";
import UserLogin from "./pages/UserLogin";
import UserRegister from "./pages/UserRegister";
import UserDashboard from "./pages/UserDashboard";
import UserProfile from "./pages/UserProfile";
import UserApplications from "./pages/UserApplications";
import UserNotifications from "./pages/UserNotifications";

function App() {
  return (
    <BrowserRouter>
      <UserAuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="/registration-form" element={<RegistrationForm />} />

          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />

          <Route path="/jobs" element={<Jobs />} />
<Route path="/jobs/filter/*" element={<Jobs />} />
<Route path="/jobs/type/*" element={<Jobs />} />
<Route path="/jobs/:slug" element={<JobDetail />} />

          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/user-register" element={<UserRegister />} />

          <Route
            path="/user/dashboard"
            element={
              <UserProtectedRoute>
                <UserDashboard />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/user/profile"
            element={
              <UserProtectedRoute>
                <UserProfile />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/user/applications"
            element={
              <UserProtectedRoute>
                <UserApplications />
              </UserProtectedRoute>
            }
          />

          <Route
            path="/user/notifications"
            element={
              <UserProtectedRoute>
                <UserNotifications />
              </UserProtectedRoute>
            }
          />

          <Route path="/admin-login" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/cv-applications"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/course-enquiries"
            element={
              <ProtectedRoute>
                <CourseEnquiries />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/company-logos"
            element={
              <ProtectedRoute>
                <CompanyLogosAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/blogs"
            element={
              <ProtectedRoute>
                <BlogAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/jobs"
            element={
              <ProtectedRoute>
                <AdminJobs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/job-applications"
            element={
              <ProtectedRoute>
                <JobApplicationsAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
        </Routes>
      </UserAuthProvider>
    </BrowserRouter>
  );
}

export default App;
