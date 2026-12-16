import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import { toast } from "react-toastify";

const AdminUsers = () => {
  const [users, setUsers] = useState([]); const [loading, setLoading] = useState(true); const [query, setQuery] = useState(""); const [role, setRole] = useState("All");
  const load = async () => { try { const { data } = await api.get("/users"); setUsers(data); } catch (e) { toast.error(e.response?.data?.message || "Could not load customers"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const visible = useMemo(() => users.filter(u => { const text = `${u.name} ${u.email} ${u.username || ""}`.toLowerCase(); return (!query || text.includes(query.toLowerCase())) && (role === "All" || (role === "Admin" ? u.isAdmin : !u.isAdmin)); }), [users, query, role]);
  const toggle = async (u) => { try { await api.put(`/users/${u._id}`, { isAdmin: !u.isAdmin }); toast.success("Access level updated"); load(); } catch (e) { toast.error(e.response?.data?.message || "Update failed"); } };
  const remove = async (u) => { if (!window.confirm(`Delete ${u.name}? This removes the account but not its order history.`)) return; try { await api.delete(`/users/${u._id}`); toast.success("Customer account deleted"); load(); } catch (e) { toast.error(e.response?.data?.message || "Delete failed"); } };
  if (loading) return <Loader />;
  const customers = users.filter(u => !u.isAdmin).length; const admins = users.filter(u => u.isAdmin).length;
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6"><div className="admin-hero"><div><div className="admin-hero-label"><span /> CUSTOMER DIRECTORY</div><h1>Customers & Access</h1><p>Review accounts, customer activity and access levels without exposing passwords or reset tokens.</p></div><Link className="admin-hero-button ghost" to="/admin">← Dashboard</Link></div>
    <div className="admin-stat-grid"><div className="admin-stat-card"><span>Total accounts</span><strong>{users.length}</strong><small>All registered users</small></div><div className="admin-stat-card"><span>Customers</span><strong>{customers}</strong><small>Shopping accounts</small></div><div className="admin-stat-card"><span>Administrators</span><strong>{admins}</strong><small>Authorized control-center users</small></div><div className="admin-stat-card"><span>Showing</span><strong>{visible.length}</strong><small>Matches current filter</small></div></div>
    <section className="admin-panel"><div className="admin-panel-head"><div><p>DIRECTORY FILTERS</p><h2>Find a customer</h2></div></div><div className="admin-page-toolbar"><input className="admin-filter-input" placeholder="Search name, email or username..." value={query} onChange={e => setQuery(e.target.value)} /><select className="admin-filter-input" value={role} onChange={e => setRole(e.target.value)}><option>All</option><option>Customer</option><option>Admin</option></select><span className="text-xs font-bold text-gray-500">Showing {visible.length} of {users.length}</span></div></section>
    {visible.length === 0 ? <Message variant="info">No customers match your current filters.</Message> : <div className="admin-table-shell"><table className="w-full text-sm"><thead><tr>{["Customer","Email","Role","Joined","Actions"].map(h => <th key={h} className="p-4 text-left font-bold">{h}</th>)}</tr></thead><tbody>{visible.map(u => <tr key={u._id} className="border-t"><td className="p-4"><p className="font-semibold">{u.name}</p><p className="text-xs text-gray-400">@{u.username || "no-username"}</p></td><td className="p-4 break-all">{u.email}</td><td className="p-4"><span className="rounded-full bg-green-50 text-green-700 px-3 py-1 text-xs font-bold">{u.isAdmin ? "Admin" : "Customer"}</span></td><td className="p-4 text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td><td className="p-4"><div className="flex flex-wrap gap-3"><Link to={`/admin/users/${u._id}`} className="text-blue-600 font-bold">View details</Link><button onClick={() => toggle(u)} className="text-primary font-semibold">{u.isAdmin ? "Remove Admin" : "Make Admin"}</button>{!u.isAdmin && <button onClick={() => remove(u)} className="text-red-500 font-semibold">Delete</button>}</div></td></tr>)}</tbody></table></div>}
  </div>;
};
export default AdminUsers;
