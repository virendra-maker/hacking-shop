import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, LogOut, Eye, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminOrders() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (!auth) {
      window.location.href = "/admin/login";
      return;
    }
    setIsAuthenticated(true);

    const stored = localStorage.getItem("orders");
    if (stored) {
      setOrders(JSON.parse(stored));
    }
  }, []);

  const handleDelete = (id: number) => {
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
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
              <div className="flex items-center gap-3 px-4 py-3 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 font-semibold">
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
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Orders Management</h1>
            <p className="text-slate-400">View and manage customer orders</p>
          </div>

          {/* Orders Table */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            {orders.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No orders yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Order ID</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Customer</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Email</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Items</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Total</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                        <td className="py-3 px-4 text-white font-semibold">#{order.id}</td>
                        <td className="py-3 px-4 text-slate-300">{order.customer}</td>
                        <td className="py-3 px-4 text-slate-300">{order.email}</td>
                        <td className="py-3 px-4 text-slate-300">{order.items.length} items</td>
                        <td className="py-3 px-4 text-cyan-400 font-semibold">${order.total.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded text-sm">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="p-2 text-blue-400 hover:bg-blue-500/20 rounded transition"
                            >
                              <Eye className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDelete(order.id)}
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
            )}
          </Card>

          {/* Order Details Modal */}
          {selectedOrder && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <Card className="bg-slate-800 border-slate-700 p-8 max-w-2xl w-full max-h-96 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Order #{selectedOrder.id}</h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-slate-400 hover:text-white text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-slate-400 text-sm">Customer</p>
                    <p className="text-white font-semibold">{selectedOrder.customer}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Email</p>
                    <p className="text-white font-semibold">{selectedOrder.email}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Date</p>
                    <p className="text-white font-semibold">{new Date(selectedOrder.date).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-6 mb-6">
                  <h3 className="text-white font-bold mb-4">Items</h3>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-slate-300">
                        <span>{item.name} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-6">
                  <div className="flex justify-between text-slate-300 mb-2">
                    <span>Subtotal</span>
                    <span>${selectedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300 mb-4">
                    <span>Tax</span>
                    <span>${selectedOrder.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total</span>
                    <span className="text-cyan-400">${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={() => setSelectedOrder(null)}
                  className="w-full mt-6 bg-cyan-500 hover:bg-cyan-600"
                >
                  Close
                </Button>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
