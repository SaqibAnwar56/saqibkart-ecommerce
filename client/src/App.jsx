import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";
import AnyAuthRoute from "./components/AnyAuthRoute";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import AdminLogin from "./pages/AdminLogin";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Checkout from "./pages/Checkout";
import OrderDetail from "./pages/OrderDetail";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/AdminProfile";
import CustomerCare from "./pages/CustomerCare";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminUserDetail from "./pages/admin/AdminUserDetail";
import AdminReviews from "./pages/admin/AdminReviews";

export default function App(){return <div className="min-h-screen flex flex-col bg-white"><Navbar/><ToastContainer position="top-right" autoClose={2200}/><main className="flex-1"><Routes>
  <Route path="/" element={<Home/>}/><Route path="/product/:id" element={<ProductDetail/>}/><Route path="/cart" element={<Cart/>}/>
  <Route path="/login" element={<Login/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/register" element={<Register/>}/>
  <Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/reset-password/:token" element={<ResetPassword/>}/>
  <Route path="/care/:topic" element={<CustomerCare/>}/>
  <Route element={<PrivateRoute/>}><Route path="/checkout" element={<Checkout/>}/><Route path="/myorders" element={<MyOrders/>}/><Route path="/profile" element={<Profile/>}/></Route>
  <Route element={<AnyAuthRoute/>}><Route path="/order/:id" element={<OrderDetail/>}/></Route>
  <Route element={<AdminRoute/>}><Route path="/admin" element={<AdminDashboard/>}/><Route path="/admin/products" element={<AdminProducts/>}/><Route path="/admin/orders" element={<AdminOrders/>}/><Route path="/admin/users" element={<AdminUsers/>}/><Route path="/admin/users/:id" element={<AdminUserDetail/>}/><Route path="/admin/reviews" element={<AdminReviews/>}/><Route path="/admin/profile" element={<Profile adminMode/>}/></Route>
</Routes></main><Footer/></div>}
