import { Route, Routes, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';


import AdminLogin from './pages/admin/AdminLogin';
import DashboardLayout from './pages/admin/DashboardLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';


function ClientLayout() {
  return (
    <div className="min-h-screen bg-electro-bg flex flex-col">
      <Navbar />
      <main className="flex-grow"><Outlet /></main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

function ProtectedRoute() {
  const isAuthenticated = localStorage.getItem('adminToken');
  return isAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* ================= CLIENT ROUTES ================= */}
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
      </Route>

      {/* ================= ADMIN ROUTES ================= */}
      <Route path="/admin/login" element={<AdminLogin />} />
      
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
        </Route>
      </Route>
    </Routes>
  );
}

// import { Route, Routes, Navigate, Outlet } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import Catalog from './pages/Catalog';
// import About from './pages/About';
// import ProductDetails from './pages/ProductDetails';


// import AdminLogin from './pages/admin/AdminLogin';
// import DashboardLayout from './pages/admin/DashboardLayout';
// import AdminDashboard from './pages/admin/AdminDashboard';
// import AdminProducts from './pages/admin/AdminProducts';
// import AdminCategories from './pages/admin/AdminCategories';


// function ClientLayout() {
//   return (
//     <div className="min-h-screen bg-electro-bg flex flex-col">
//       <Navbar />
//       <main className="flex-grow"><Outlet /></main>
//       <Footer />
//     </div>
//   );
// }

// function ProtectedRoute() {
//   const isAuthenticated = localStorage.getItem('adminToken');
//   return isAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
// }

// export default function App() {
//   return (
//     <Routes>
//       {/* ================= CLIENT ROUTES ================= */}
//       <Route element={<ClientLayout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/catalog" element={<Catalog />} />
//         <Route path="/product/:id" element={<ProductDetails />} />
//         <Route path="/about" element={<About />} />
//       </Route>

//       {/* ================= ADMIN ROUTES ================= */}
//       <Route path="/admin/login" element={<AdminLogin />} />
      
//       <Route element={<ProtectedRoute />}>
//         <Route path="/admin" element={<DashboardLayout />}>
//           <Route index element={<Navigate to="/admin/dashboard" replace />} />
//           <Route path="dashboard" element={<AdminDashboard />} />
//           <Route path="products" element={<AdminProducts />} />
//           <Route path="categories" element={<AdminCategories />} />
//         </Route>
//       </Route>
//     </Routes>
//   );
// }