import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import { toast } from "react-toastify";
import { formatPKR } from "../../utils/currency";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [deliveryFilter, setDeliveryFilter] = useState("All");

  const load = async () => {
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (e) {
      toast.error(e.response?.data?.message || "Could not load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const visible = useMemo(() => orders.filter((o) => {
    const text = `${o._id} ${o.user?.name || ""} ${o.user?.email || ""}`.toLowerCase();
    const paymentOk = paymentFilter === "All" || (paymentFilter === "Paid" ? o.isPaid : paymentFilter === "Pending" ? !o.isPaid : o.paymentMethod === "EASYPAISA");
    const deliveryOk = deliveryFilter === "All" || (deliveryFilter === "Delivered" ? o.isDelivered : !o.isDelivered);
    return (!query || text.includes(query.toLowerCase())) && paymentOk && deliveryOk;
  }), [orders, query, paymentFilter, deliveryFilter]);

  const verify = async (id) => { try { await api.put(`/orders/${id}/pay`); toast.success("Payment verified"); load(); } catch (e) { toast.error(e.response?.data?.message || "Verification failed"); } };
  const deliver = async (id) => { try { await api.put(`/orders/${id}/deliver`); toast.success("Order marked delivered"); load(); } catch (e) { toast.error(e.response?.data?.message || "Update failed"); } };
  const updateStatus = async (id, status) => { try { await api.put(`/orders/${id}/status`, { status }); toast.success(`Status: ${status.replaceAll("_", " ").toLowerCase()}`); load(); } catch (e) { toast.error(e.response?.data?.message || "Status update failed"); } };

  if (loading) return <Loader />;
  const pendingPayment = orders.filter(o => !o.isPaid && o.paymentMethod === "EASYPAISA").length;
  const pendingDelivery = orders.filter(o => !o.isDelivered).length;
  const paid = orders.filter(o => o.isPaid).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div className="admin-hero"><div><div className="admin-hero-label"><span /> ADMIN · OPERATIONS</div><h1>Order Management</h1><p>Search, verify payments and complete delivery status for every customer order.</p></div><Link to="/admin" className="admin-hero-button ghost">← Dashboard</Link></div>
      <div className="admin-stat-grid"><div className="admin-stat-card"><span>Total orders</span><strong>{orders.length}</strong><small>All customer orders</small></div><div className="admin-stat-card"><span>Payment review</span><strong>{pendingPayment}</strong><small>Easypaisa waiting for verification</small></div><div className="admin-stat-card"><span>Awaiting delivery</span><strong>{pendingDelivery}</strong><small>Orders still to fulfill</small></div><div className="admin-stat-card"><span>Paid</span><strong>{paid}</strong><small>Verified or collected</small></div></div>
      <section className="admin-panel"><div className="admin-panel-head"><div><p>ORDER FILTERS</p><h2>Find an order quickly</h2></div></div><div className="admin-page-toolbar"><input className="admin-filter-input" placeholder="Search order, customer or email..." value={query} onChange={e => setQuery(e.target.value)} /><select className="admin-filter-input" value={paymentFilter} onChange={e => setPaymentFilter(e.target.value)}><option>All</option><option>Paid</option><option>Pending</option><option value="EASYPAISA">Easypaisa</option></select><select className="admin-filter-input" value={deliveryFilter} onChange={e => setDeliveryFilter(e.target.value)}><option>All</option><option>Delivered</option><option>Pending</option></select><span className="text-xs font-bold text-gray-500">Showing {visible.length} of {orders.length}</span></div></section>
      {visible.length === 0 ? <Message variant="info">No orders match your current filters.</Message> : <div className="admin-table-shell"><table className="w-full text-sm"><thead><tr>{["Order","Customer","Date","Total","Payment","Delivery","Action"].map(h => <th key={h} className="p-4 text-left font-bold">{h}</th>)}</tr></thead><tbody>{visible.map(o => <tr key={o._id} className="border-t"><td className="p-4 font-bold">#{o._id.slice(-8)}</td><td className="p-4"><p>{o.user?.name || "—"}</p><div className="text-xs text-gray-400">{o.user?.email}</div></td><td className="p-4">{new Date(o.createdAt).toLocaleDateString()}</td><td className="p-4 font-bold">{formatPKR(o.totalPrice)}</td><td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-bold ${o.isPaid ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>{o.isPaid ? "Paid" : o.paymentMethod === "EASYPAISA" ? "Verify Easypaisa" : "COD"}</span>{o.paymentReference && <div className="text-xs text-gray-500 mt-1">Ref: {o.paymentReference}</div>}</td><td className="p-4"><select value={o.orderStatus || (o.isDelivered ? "DELIVERED" : "PLACED")} onChange={e => updateStatus(o._id, e.target.value)} className="admin-status-select"><option value="PLACED">Placed</option><option value="CONFIRMED">Confirmed</option><option value="PROCESSING">Processing</option><option value="SHIPPED">Shipped</option><option value="OUT_FOR_DELIVERY">Out for delivery</option><option value="DELIVERED">Delivered</option><option value="CANCELLED">Cancelled</option></select></td><td className="p-4"><div className="flex flex-wrap gap-2">{!o.isPaid && o.paymentMethod === "EASYPAISA" && <button onClick={() => verify(o._id)} className="text-primary font-bold">Verify Pay</button>}<Link to={`/order/${o._id}`} className="text-blue-600 font-bold">Details</Link></div></td></tr>)}</tbody></table></div>}
    </div>
  );
}
