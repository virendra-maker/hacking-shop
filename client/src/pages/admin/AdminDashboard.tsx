import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, LogOut, Package, Users, ShoppingBag, TrendingUp, Plus } from "lucide-react";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [stats, setStats] = useState({
    totalProducts: 12,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    if (!auth) {
      window.location.href = "/admin/login";
      return;
    }
    setIsAuthenticated(true);

    // Load stats from localStorage
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const revenue = orders.reduce((sum: number, order: any) => sum + order.total, 0);
    
    setStats({
      totalProducts: 12,
      totalOrders: orders.length,
      totalUsers: orders.length > 0 ? new Set(orders.map((o: any) => o.email)).size : 0,
      totalRevenue: revenue
    });
  }, []);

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
              <div className="flex items-center gap-3 px-4 py-3 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 font-semibold">
                <TrendingUp className="w-5 h-5" />
                Dashboard
              </div>
            </Link>
            <Link href="/admin/products">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                <Package className="w-5 h-5" />
                Products
              </div>
            </Link>
            <Link href="/admin/categories">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                <ShoppingBag className="w-5 h-5" />
                Categories
              </div>
            </Link>
            <Link href="/admin/orders">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                <ShoppingBag className="w-5 h-5" />
                Orders
              </div>
            </Link>
            <Link href="/admin/services">
              <div className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 rounded transition">
                <Package className="w-5 h-5" />
                Services
              </div>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-slate-400">Welcome to the admin panel</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Total Products</p>
                  <p className="text-4xl font-bold text-white">{stats.totalProducts}</p>
                </div>
                <Package className="w-12 h-12 text-cyan-400 opacity-20" />
              </div>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Total Orders</p>
                  <p className="text-4xl font-bold text-white">{stats.totalOrders}</p>
                </div>
                <ShoppingBag className="w-12 h-12 text-green-400 opacity-20" />
              </div>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Total Users</p>
                  <p className="text-4xl font-bold text-white">{stats.totalUsers}</p>
                </div>
                <Users className="w-12 h-12 text-blue-400 opacity-20" />
              </div>
            </Card>

            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Total Revenue</p>
                  <p className="text-4xl font-bold text-white">${stats.totalRevenue.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-yellow-400 opacity-20" />
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
            <div className="grid md:grid-cols-4 gap-4">
              <Link href="/admin/products">
                <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </Link>
              <Link href="/admin/services">
                <Button className="w-full bg-blue-500 hover:bg-blue-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Button>
              </Link>
              <Link href="/admin/categories">
                <Button className="w-full bg-green-500 hover:bg-green-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              </Link>
              <Link href="/admin/orders">
                <Button className="w-full bg-purple-500 hover:bg-purple-600">
                  View Orders
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Orders */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Orders</h2>
            {stats.totalOrders === 0 ? (
              <p className="text-slate-400">No orders yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Order ID</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Customer</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Total</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {JSON.parse(localStorage.getItem("orders") || "[]").slice(-5).reverse().map((order: any) => (
                      <tr key={order.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                        <td className="py-3 px-4 text-white">#{order.id}</td>
                        <td className="py-3 px-4 text-slate-300">{order.customer}</td>
                        <td className="py-3 px-4 text-cyan-400 font-semibold">${order.total.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded text-sm">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </main>
      </div>
    </div>
  );
}
