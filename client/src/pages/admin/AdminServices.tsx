import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, LogOut, Package, Edit, Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminServices() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    price: 0,
    description: "",
    duration: ""
  });

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (!auth) {
      window.location.href = "/admin/login";
      return;
    }
    setIsAuthenticated(true);

    const stored = localStorage.getItem("adminServices");
    if (stored) {
      setServices(JSON.parse(stored));
    } else {
      const defaults = [
        { id: 1, name: "Penetration Testing", type: "Security Audit", price: 2500, description: "Full penetration testing service", duration: "2 weeks" },
        { id: 2, name: "Security Consultation", type: "Consulting", price: 150, description: "Expert security consultation", duration: "1 hour" },
        { id: 3, name: "Network Security Audit", type: "Audit", price: 1800, description: "Complete network security assessment", duration: "1 week" },
      ];
      setServices(defaults);
      localStorage.setItem("adminServices", JSON.stringify(defaults));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) : value
    }));
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      const updated = services.map(s =>
        s.id === editingId ? { ...s, ...formData } : s
      );
      setServices(updated);
      localStorage.setItem("adminServices", JSON.stringify(updated));
      setEditingId(null);
    } else {
      const newService = {
        id: Date.now(),
        ...formData
      };
      const updated = [...services, newService];
      setServices(updated);
      localStorage.setItem("adminServices", JSON.stringify(updated));
    }

    setFormData({ name: "", type: "", price: 0, description: "", duration: "" });
    setShowForm(false);
  };

  const handleEdit = (service: any) => {
    setFormData(service);
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    localStorage.setItem("adminServices", JSON.stringify(updated));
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
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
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
              <div className="flex items-center gap-3 px-4 py-3 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 font-semibold">
                <Package className="w-5 h-5" />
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
              <h1 className="text-4xl font-bold text-white mb-2">Services Management</h1>
              <p className="text-slate-400">Manage your professional services</p>
            </div>
            <Button
              onClick={() => {
                setShowForm(!showForm);
                setEditingId(null);
                setFormData({ name: "", type: "", price: 0, description: "", duration: "" });
              }}
              className="bg-cyan-500 hover:bg-cyan-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                {editingId ? "Edit Service" : "Add New Service"}
              </h2>
              <form onSubmit={handleAddService} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Service Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="text"
                    name="type"
                    placeholder="Service Type"
                    value={formData.type}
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
                    name="duration"
                    placeholder="Duration (e.g., 1 week)"
                    value={formData.duration}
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
                    {editingId ? "Update Service" : "Add Service"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                      setFormData({ name: "", type: "", price: 0, description: "", duration: "" });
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

          {/* Services Table */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Type</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Price</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Duration</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                      <td className="py-3 px-4 text-white font-semibold">{service.name}</td>
                      <td className="py-3 px-4 text-slate-300">{service.type}</td>
                      <td className="py-3 px-4 text-cyan-400 font-semibold">${service.price}</td>
                      <td className="py-3 px-4 text-slate-300">{service.duration}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(service)}
                            className="p-2 text-blue-400 hover:bg-blue-500/20 rounded transition"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(service.id)}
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
