import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const AdminProfile = ({ adminMode=false }) => {
  const { userInfo, adminInfo } = useContext(AuthContext);
  const info = adminMode ? adminInfo : userInfo;
  return <div className="max-w-4xl mx-auto px-4 py-12"><div className="rounded-3xl border bg-white p-8 shadow-sm">
    <p className="text-sm font-bold uppercase tracking-widest text-primary">{adminMode ? "Administrator account" : "Customer account"}</p>
    <h1 className="text-3xl font-black mt-2">{adminMode ? "Admin Profile" : "My Profile"}</h1>
    <div className="mt-8 grid sm:grid-cols-3 gap-4"><div className="rounded-2xl bg-gray-50 p-5"><p className="text-xs text-gray-500">Name</p><p className="font-bold mt-1">{info?.name || "—"}</p></div><div className="rounded-2xl bg-gray-50 p-5"><p className="text-xs text-gray-500">Username</p><p className="font-bold mt-1">{info?.username || "—"}</p></div><div className="rounded-2xl bg-gray-50 p-5"><p className="text-xs text-gray-500">Email</p><p className="font-bold mt-1 break-all">{info?.email || "—"}</p></div></div>
    <div className="mt-6 flex flex-wrap gap-3">{adminMode ? <><Link className="btn-primary" to="/admin">Back to Dashboard</Link><Link className="btn-secondary" to="/admin/users">Manage Customers</Link><Link className="btn-secondary" to="/admin/reviews">Review Feedback</Link></> : <><Link className="btn-primary" to="/myorders">My Orders</Link><Link className="btn-secondary" to="/">Continue Shopping</Link></>}</div>
  </div></div>;
};
export default AdminProfile;
