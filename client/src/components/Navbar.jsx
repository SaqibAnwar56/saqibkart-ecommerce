import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import SearchBox from "./SearchBox";
import AdminNotifications from "./AdminNotifications";

export default function Navbar(){
  const {userInfo, adminInfo, logout, adminLogout}=useContext(AuthContext); const {cartItems}=useContext(CartContext); const navigate=useNavigate(); const count=cartItems.reduce((a,i)=>a+i.qty,0);
  const signOut=async()=>{await logout();navigate('/')}; const adminSignOut=async()=>{await adminLogout();navigate('/admin/login')};
  return <nav className="bg-white/95 backdrop-blur sticky top-0 z-50 border-b border-gray-100 shadow-sm"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[76px] flex items-center gap-5"><Link to="/" className="shrink-0 flex items-center gap-2 text-2xl font-black tracking-tight text-gray-950"><span className="brand-bag">◆</span>SAQIB<span className="text-primary">KART</span></Link><div className="hidden lg:block flex-1 max-w-xl mx-auto"><SearchBox/></div><div className="ml-auto flex items-center gap-4 text-sm font-bold text-gray-700"><Link to="/" className="hidden sm:block hover:text-primary">Home</Link><a href="/#products" className="hidden sm:block hover:text-primary">Products</a>
    {!adminInfo&&<Link to="/cart" className="relative hover:text-primary">Cart <span className="ml-1 inline-flex min-w-5 h-5 px-1 items-center justify-center rounded-full bg-primary text-white text-xs">{count}</span></Link>}
    {userInfo&&!adminInfo&&<><Link to="/profile" className="hidden md:block hover:text-primary">{userInfo.name}</Link><Link to="/myorders" className="hidden lg:block hover:text-primary">My Orders</Link><button onClick={signOut} className="hover:text-primary">Logout</button></>}
    {adminInfo&&<><AdminNotifications/><Link to="/admin" className="rounded-xl bg-gray-950 text-white px-3 py-2 hover:bg-gray-800">Control Center</Link><Link to="/admin/profile" className="hidden md:block text-primary">{adminInfo.name}</Link><button onClick={adminSignOut} className="hover:text-primary">Admin Logout</button></>}
    {!userInfo&&!adminInfo&&<><Link to="/login" className="hover:text-primary">Login</Link><Link to="/register" className="hidden sm:block btn-primary">Create Account</Link></>}
  </div></div><div className="lg:hidden px-4 pb-3"><SearchBox/></div></nav>
}
