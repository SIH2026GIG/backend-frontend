import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BookService from "./pages/BookService";
import WorkerOnboarding from "./pages/WorkerOnboarding";
import Emergency from "./pages/Emergency";
import ForWorkers from "./pages/ForWorkers";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import DashboardBookings from "./pages/dashboard/DashboardBookings";
import DashboardWallet from "./pages/dashboard/DashboardWallet";
import DashboardProfile from "./pages/dashboard/DashboardProfile";
import WorkerDashboard from "./pages/dashboard/WorkerDashboard";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminVerifyWorkers from "./pages/admin/AdminVerifyWorkers";
import AdminWorkers from "./pages/admin/AdminWorkers";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminForecasting from "./pages/admin/AdminForecasting";
import AdminLogin from "./pages/AdminLogin";
import RequireAdminAuth from "./components/RequireAdminAuth";
import ComingSoon from "./pages/ComingSoon";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/book/:serviceId" element={<BookService />} />
          <Route path="/worker-onboarding" element={<WorkerOnboarding />} />
          <Route path="/for-workers" element={<ForWorkers />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/dashboard" element={<DashboardOverview />} />
          <Route path="/dashboard/bookings" element={<DashboardBookings />} />
          <Route path="/dashboard/wallet" element={<DashboardWallet />} />
          <Route path="/dashboard/profile" element={<DashboardProfile />} />
          <Route path="/worker-dashboard" element={<WorkerDashboard />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAdminAuth><AdminOverview /></RequireAdminAuth>} />
          <Route path="/admin/verify" element={<RequireAdminAuth><AdminVerifyWorkers /></RequireAdminAuth>} />
          <Route path="/admin/workers" element={<RequireAdminAuth><AdminWorkers /></RequireAdminAuth>} />
          <Route path="/admin/bookings" element={<RequireAdminAuth><AdminBookings /></RequireAdminAuth>} />
          <Route path="/admin/forecasting" element={<RequireAdminAuth><AdminForecasting /></RequireAdminAuth>} />
          <Route path="/forgot-password" element={<ComingSoon title="Password Reset" />} />
          <Route path="*" element={<ComingSoon title="Page Not Found" />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
