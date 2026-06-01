import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import AppointmentPage from "./pages/AppointmentPage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import ManagerDashboardPage from "./pages/ManagerDashboardPage";
import ClientDashboardPage from "./pages/ClientDashboardPage";

const App = () => (
  <Routes>
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/book-appointment" element={<AppointmentPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Route>

    <Route element={<ProtectedRoute roles={["super-admin", "manager", "client"]} />}>
      <Route element={<DashboardLayout />}>
        <Route element={<ProtectedRoute roles={["super-admin"]} />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminDashboardPage />} />
          <Route path="/admin/projects" element={<AdminDashboardPage />} />
          <Route path="/admin/content" element={<AdminDashboardPage />} />
        </Route>
        <Route element={<ProtectedRoute roles={["manager"]} />}>
          <Route path="/manager" element={<ManagerDashboardPage />} />
          <Route path="/manager/projects" element={<ManagerDashboardPage />} />
        </Route>
        <Route element={<ProtectedRoute roles={["client"]} />}>
          <Route path="/client" element={<ClientDashboardPage />} />
          <Route path="/client/projects" element={<ClientDashboardPage />} />
          <Route path="/client/support" element={<ClientDashboardPage />} />
        </Route>
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
