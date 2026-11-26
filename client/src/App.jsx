import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthLogin from "./pages/AuthLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminTakeOrder from "./pages/AdminTakeOrder";
import MenuManagerPage from "./pages/MenuManagerPage";
import WaiterDashboard from "./pages/WaiterDashboard";
import Welcome from "./pages/Welcome";
import PublicLayout from "./components/PublicLayout";
import PublicMenuPage from "./pages/PublicMenuPage";
import OurStoryPage from "./pages/OurStoryPage";
import ContactPage from "./pages/ContactPage";
import AwardsPage from "./pages/AwardsPage";
import BookingPage from "./pages/BookingPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Welcome />} />
            <Route path="/menu" element={<PublicMenuPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          <Route path="/auth/login" element={<AuthLogin />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/menu-manager"
            element={
              <ProtectedRoute role="admin">
                <MenuManagerPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/take-order"
            element={
              <ProtectedRoute role="admin">
                <AdminTakeOrder />
              </ProtectedRoute>
            }
          />

          <Route
            path="/waiter"
            element={
              <ProtectedRoute role="waiter">
                <WaiterDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
