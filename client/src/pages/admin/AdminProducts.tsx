import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, LogOut, Package, Edit, Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminProducts() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: 0,
    description: "",
    image: "📦"
  });

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (!auth) {
      window.location.href = "/admin/login";
      return;
    }
    setIsAuthenticated(true);

    // Load products from localStorage or use defaults
    const stored = localStorage.getItem("adminProducts");
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      const defaults = [
        { id: 1, name: "Burp Suite Professional", category: "Web Security", price: 399, image: "🔍", description: "Advanced web vulnerability scanner" },
        { id: 2, name: "Metasploit Framework", category: "Penetration Testing", price: 0, image: "⚔️", description: "Comprehensive penetration testing platform" },
        { id: 3, name: "Wireshark Pro", category: "Network Analysis", price: 199, image: "📡", description: "Network protocol analyzer" },
        { id: 4, name: "Kali Linux Suite", category: "Operating System", price: 0, image: "🐉", description: "Complete penetration testing OS" },
      ];
      setProducts(defaults);
      localStorage.setItem("adminProducts", JSON.stringify(defaults));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) : value
    }));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing product
      const updated = products.map(p =>
        p.id === editingId ? { ...p, ...formData } : p
      );
      setProducts(updated);
      localStorage.setItem("adminProducts", JSON.stringify(updated));
      setEditingId(null);
    } else {
      // Add new product
      const newProduct = {
        id: Date.now(),
        ...formData
      };
      const updated = [...products, newProduct];
      setProducts(updated);
      localStorage.setItem("adminProducts", JSON.stringify(updated));
    }

    setFormData({ name: "", category: "", price: 0, description: "", image: "📦" });
    setShowForm(false);
  };

  const handleEdit = (product: any) => {
    setFormData(product);
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem("adminProducts", JSON.stringify(updated));
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    window.location.href = "/admin/login";
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-cyan-400 transition">
            <Shield className="w-6 h-6 text-cyan-400" />
            Admin Panel
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-300 hover:text-red-400 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </nav>

      {/* Sidebar + Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-950 border-r border-slate-700 min-h-screen p-6">
          <nav className="space-y-4">
            <Link href="/admin/dashboard">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                Dashboard
              </div>
            </Link>
            <Link href="/admin/products">
              <div className="flex items-center gap-3 px-4 py-3 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 font-semibold">
                <Package className="w-5 h-5" />
                Products
              </div>
            </Link>
            <Link href="/admin/categories">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                Categories
              </div>
            </Link>
            <Link href="/admin/orders">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                Orders
              </div>
            </Link>
            <Link href="/admin/services">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                Services
              </div>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Products Management</h1>
              <p className="text-slate-400">Manage your products and tools</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm);
                setEditingId(null);
                setFormData({ name: "", category: "", price: 0, description: "", image: "📦" });
              }}
              className="bg-cyan-500 hover:bg-cyan-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="text"
                    name="image"
                    placeholder="Emoji/Icon"
                    value={formData.image}
                    onChange={handleInputChange}
                    className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  rows={3}
                />
                <div className="flex gap-4">
                  <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600">
                    {editingId ? "Update Product" : "Add Product"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                      setFormData({ name: "", category: "", price: 0, description: "", image: "📦" });
                    }}
                    variant="outline"
                    className="border-slate-600 text-slate-300"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Products Table */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Icon</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Category</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Price</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                      <td className="py-3 px-4 text-2xl">{product.image}</td>
                      <td className="py-3 px-4 text-white font-semibold">{product.name}</td>
                      <td className="py-3 px-4 text-slate-300">{product.category}</td>
                      <td className="py-3 px-4 text-cyan-400 font-semibold">
                        {product.price === 0 ? "Free" : `$${product.price}`}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-blue-400 hover:bg-blue-500/20 rounded transition"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 text-red-400 hover:bg-red-500/20 rounded transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
