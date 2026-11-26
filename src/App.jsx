import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import CategoryRoute from './pages/CategoryProducts/CategoryRoute';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import MyBookings from './pages/MyBookings/MyBookings';
import Profile from './pages/Profile/Profile';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import AdminLayout from './admin/Layout/AdminLayout';
import Dashboard from './admin/Dashboard/Dashboard';
import AdminProducts from './admin/Products/Products';
import ProductForm from './admin/Products/ProductForm';
import AdminBookings from './admin/Bookings/Bookings';
import AdminUsers from './admin/Users/Users';
import AdminCategories from './admin/Categories/Categories';
import AdminSettings from './admin/Settings/Settings';
import NotFound from './pages/NotFound/NotFound';

export default function App() {
  const inAdmin = useLocation().pathname.startsWith('/admin');
  return (
    <div className="flex min-h-screen flex-col">
      {!inAdmin && <Navbar />}
      <main className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<CategoryRoute slug="men" fallbackTitle="بدل رجالي" />} />
          <Route path="/kids" element={<CategoryRoute slug="kids" fallbackTitle="بدل أطفال" />} />
          <Route path="/category/:slug" element={<CategoryRoute />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/:id/edit" element={<ProductForm />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!inAdmin && <Footer />}
      <Toaster position="top-center" toastOptions={{ className: 'font-sans' }} />
    </div>
  );
}
