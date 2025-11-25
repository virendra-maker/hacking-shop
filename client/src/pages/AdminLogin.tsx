import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, Lock, Mail } from "lucide-react";
import { useState } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple authentication (hardcoded for demo)
    if (email === "admin@hackingshop.com" && password === "admin123") {
      localStorage.setItem("adminAuth", JSON.stringify({
        email,
        loggedIn: true,
        loginTime: new Date().toISOString()
      }));
      window.location.href = "/admin/dashboard";
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <span className="text-2xl font-bold text-white">Hacking Shop</span>
          </div>
          <p className="text-slate-400">Admin Panel</p>
        </div>

        {/* Login Card */}
        <Card className="bg-slate-800 border-slate-700 p-8">
          <h1 className="text-2xl font-bold text-white mb-6">Admin Login</h1>

          {error && (
            <div className="bg-red-500/20 border border-red-500 rounded p-4 mb-6 text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-white font-semibold mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hackingshop.com"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-white font-semibold mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Login Button */}
            <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 mt-6">
              Login
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-slate-400 text-sm mb-3">Demo Credentials:</p>
            <div className="bg-slate-700/50 rounded p-3 space-y-1 text-sm text-slate-300">
              <p><strong>Email:</strong> admin@hackingshop.com</p>
              <p><strong>Password:</strong> admin123</p>
            </div>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
