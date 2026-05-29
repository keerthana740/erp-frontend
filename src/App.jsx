import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import EmployeeLayout from './layouts/EmployeeLayout';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/employee/Dashboard';
import Billing from './pages/employee/Billing';
import Attendance from './pages/employee/Attendance';
import Profile from './pages/employee/Profile';
import Layout from './layouts/Layout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ExampleDashboard from './pages/ExampleDashboard';
// Admin Pages
import ProductManagement from './pages/admin/ProductManagement';
import OrderManagement from './pages/admin/OrderManagement';
import CustomerManagement from './pages/admin/CustomerManagement';
import InventoryManagement from './pages/admin/InventoryManagement';
import EmployeeManagement from './pages/admin/EmployeeManagement';
import ReportManagement from './pages/admin/ReportManagement';
import './App.css';
import './styles/global.css';

// Role-based redirect component
const RoleBasedRedirect = () => {
  const userRole = localStorage.getItem('userRole');

  // Only 'admin' role gets admin dashboard
  if (userRole === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return <Navigate to="/employee/dashboard" replace />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Employee Routes with Sidebar */}
          <Route
            path="/employee/dashboard"
            element={
              <ProtectedRoute>
                <EmployeeLayout>
                  <Dashboard />
                </EmployeeLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/billing"
            element={
              <ProtectedRoute>
                <EmployeeLayout>
                  <Billing />
                </EmployeeLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/attendance"
            element={
              <ProtectedRoute>
                <EmployeeLayout>
                  <Attendance />
                </EmployeeLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/profile"
            element={
              <ProtectedRoute>
                <EmployeeLayout>
                  <Profile />
                </EmployeeLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ProductManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <OrderManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/customers"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <CustomerManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <InventoryManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/employees"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <EmployeeManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ReportManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Profile />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* New Modern Dashboard Route */}
          <Route
            path="/modern-dashboard"
            element={
              <Layout>
                <ExampleDashboard />
              </Layout>
            }
          />

          {/* Role-based Redirect */}
          <Route path="/" element={<RoleBasedRedirect />} />
          <Route path="/dashboard" element={<RoleBasedRedirect />} />
          <Route path="*" element={<RoleBasedRedirect />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
