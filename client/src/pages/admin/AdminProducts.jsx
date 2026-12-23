import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import { toast } from "react-toastify";
import { formatPKR } from "../../utils/currency";
import ProductImage from "../../components/ProductImage";

const emptyForm = { name: "", price: "", category: "", image: "", countInStock: "", description: "" };
const categories = ["Men", "Women", "Kids", "Mobiles", "Electronics", "Shoes", "Bags", "Beauty", "Sports", "Home & Kitchen", "Accessories", "Unisex"];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("Active");
  const [stockFilter, setStockFilter] = useState("All");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const firstPage = await api.get("/products/admin?pageNumber=1&limit=100");
      const allProducts = [...firstPage.data.products];
      for (let page = 2; page <= firstPage.data.pages; page += 1) {
        const { data } = await api.get(`/products/admin?pageNumber=${page}&limit=100`);
        allProducts.push(...data.products);
      }
      setProducts(allProducts);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const visible = useMemo(() => products.filter((product) => {
    const matchesCategory = filter === "All" || product.category === filter;
    const matchesStatus = statusFilter === "All"
      || (statusFilter === "Active" && !product.isDeleted)
      || (statusFilter === "Archived" && product.isDeleted);
    const matchesStock = stockFilter === "All"
      || (stockFilter === "Low stock" && product.countInStock > 0 && product.countInStock <= 5)
      || (stockFilter === "Out of stock" && product.countInStock === 0);
    return matchesCategory && matchesStatus && matchesStock
      && product.name.toLowerCase().includes(query.toLowerCase());
  }), [products, filter, statusFilter, stockFilter, query]);

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const edit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      countInStock: product.countInStock,
      description: product.description,
    });
    setEditingId(product._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (event) => {
    event.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price), countInStock: Number(form.countInStock) };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        toast.success("Product updated successfully");
      } else {
        await api.post("/products", payload);
        toast.success("Product created successfully");
      }
      reset();
      await fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save product");
    }
  };

  const archive = async (id) => {
    if (!window.confirm("Move this product to Archived? Customers will no longer see it, and you can restore it later.")) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("Product archived. You can restore it anytime.");
      await fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not archive product");
    }
  };

  const restore = async (id) => {
    try {
      await api.patch(`/products/${id}/restore`);
      toast.success("Product restored to the active catalog");
      await fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not restore product");
    }
  };

  const activeCount = products.filter((product) => !product.isDeleted).length;
  const archivedCount = products.filter((product) => product.isDeleted).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div className="admin-hero">
        <div>
          <div className="admin-hero-label"><span /> CATALOG OPERATIONS</div>
          <h1>Product command center</h1>
          <p>Manage every product field, including price, stock, category, description and image.</p>
        </div>
        <button onClick={() => { reset(); setShowForm(true); }} className="admin-hero-button">+ Add product</button>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat-card"><span>Active products</span><strong>{activeCount}</strong><small>Visible to customers</small></div>
        <div className="admin-stat-card"><span>Archived</span><strong>{archivedCount}</strong><small>Can be edited and restored</small></div>
        <div className="admin-stat-card"><span>Low stock</span><strong>{products.filter((product) => !product.isDeleted && product.countInStock > 0 && product.countInStock <= 5).length}</strong><small>Five or fewer units</small></div>
        <div className="admin-stat-card"><span>Out of stock</span><strong>{products.filter((product) => !product.isDeleted && product.countInStock === 0).length}</strong><small>Needs replenishment</small></div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-head"><div><p>CATALOG FILTERS</p><h2>Find products quickly</h2></div></div>
        <div className="admin-page-toolbar">
          <input className="admin-filter-input" placeholder="Search product name..." value={query} onChange={(event) => setQuery(event.target.value)} />
          <select className="admin-filter-input" value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="All">All categories</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <select className="admin-filter-input" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option>Active</option><option>Archived</option><option>All</option>
          </select>
          <select className="admin-filter-input" value={stockFilter} onChange={(event) => setStockFilter(event.target.value)}>
            <option>All</option><option>Low stock</option><option>Out of stock</option>
          </select>
          <span className="text-xs font-bold text-gray-500">Showing {visible.length} of {products.length}</span>
        </div>
      </div>

      {showForm && (
        <form onSubmit={submit} className="admin-panel grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <p className="text-primary text-xs font-black uppercase tracking-widest">{editingId ? "Edit product" : "New product"}</p>
            <h2 className="text-2xl font-black mt-1">{editingId ? "Update catalog item" : "Add to SAQIBKART catalog"}</h2>
          </div>
          <label className="space-y-1"><span className="text-sm font-semibold">Product name</span><input required minLength="3" maxLength="120" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="field w-full" /></label>
          <label className="space-y-1"><span className="text-sm font-semibold">Price (PKR)</span><input required min="1" step="1" type="number" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} className="field w-full" /></label>
          <label className="space-y-1"><span className="text-sm font-semibold">Category</span><select required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="field w-full"><option value="">Select category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="space-y-1"><span className="text-sm font-semibold">Stock quantity</span><input required min="0" step="1" type="number" value={form.countInStock} onChange={(event) => setForm({ ...form, countInStock: event.target.value })} className="field w-full" /></label>
          <label className="md:col-span-2 space-y-1"><span className="text-sm font-semibold">Image path or URL</span><input required value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} className="field w-full" placeholder="/images/product-name.jpg or https://..." /></label>
          <label className="md:col-span-2 space-y-1"><span className="text-sm font-semibold">Description</span><textarea required minLength="10" maxLength="2000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="field w-full min-h-28" /></label>
          {form.image && <div className="md:col-span-2"><p className="text-sm font-semibold mb-2">Image preview</p><ProductImage image={form.image} productName={form.name} alt={form.name || "Product preview"} width={240} /></div>}
          <div className="flex gap-3 md:col-span-2"><button className="btn-primary">{editingId ? "Save all changes" : "Create product"}</button><button type="button" onClick={reset} className="btn-secondary">Cancel</button></div>
        </form>
      )}

      {loading ? <Loader /> : visible.length === 0 ? <Message variant="info">No products match your current search/filter.</Message> : (
        <div className="admin-table-shell overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr><th className="p-3 text-left">Product</th><th className="p-3 text-left">Category</th><th className="p-3 text-left">Price</th><th className="p-3 text-left">Stock</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">Actions</th></tr></thead>
            <tbody>{visible.map((product) => (
              <tr key={product._id} className="border-t border-gray-100">
                <td className="p-3"><div className="flex items-center gap-3"><ProductImage image={product.image} productName={product.name} alt="" width={96} className="admin-product-thumb" /><div><b>{product.name}</b><span className="block text-xs text-gray-500">{product.numReviews} reviews · {Number(product.rating || 0).toFixed(1)}★</span></div></div></td>
                <td className="p-3"><span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-bold">{product.category}</span></td>
                <td className="p-3 font-black">{formatPKR(product.price)}</td>
                <td className="p-3"><span className={`font-bold ${product.countInStock <= 5 ? "text-amber-600" : "text-green-700"}`}>{product.countInStock}</span></td>
                <td className="p-3"><span className={`text-xs font-bold ${product.isDeleted ? "text-red-600" : "text-green-700"}`}>{product.isDeleted ? "Archived" : "Active"}</span></td>
                <td className="p-3 text-right whitespace-nowrap">
                  <button onClick={() => edit(product)} className="text-primary font-bold mr-4">Edit</button>
                  {product.isDeleted
                    ? <button onClick={() => restore(product._id)} className="text-green-700 font-bold">Restore</button>
                    : <button onClick={() => archive(product._id)} className="text-red-600 font-bold">Archive</button>}
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <Link to="/admin/orders" className="text-primary font-bold text-sm">Go to order operations →</Link>
    </div>
  );
}
