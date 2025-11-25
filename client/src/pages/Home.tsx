import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ShoppingCart, Shield, Zap, Lock } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Burp Suite Professional",
      category: "Web Security",
      price: 399,
      image: "🔍",
      description: "Advanced web vulnerability scanner"
    },
    {
      id: 2,
      name: "Metasploit Framework",
      category: "Penetration Testing",
      price: 0,
      image: "⚔️",
      description: "Comprehensive penetration testing platform"
    },
    {
      id: 3,
      name: "Wireshark Pro",
      category: "Network Analysis",
      price: 199,
      image: "📡",
      description: "Network protocol analyzer"
    },
    {
      id: 4,
      name: "Kali Linux Suite",
      category: "Operating System",
      price: 0,
      image: "🐉",
      description: "Complete penetration testing OS"
    }
  ];

  const categories = [
    { name: "Penetration Testing", icon: "⚔️", count: 24 },
    { name: "Network Tools", icon: "📡", count: 18 },
    { name: "Forensics", icon: "🔬", count: 12 },
    { name: "Web Security", icon: "🔒", count: 31 },
    { name: "Cryptography", icon: "🔐", count: 15 },
    { name: "Reverse Engineering", icon: "🔧", count: 9 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-cyan-400 transition">
            <Shield className="w-6 h-6 text-cyan-400" />
            {APP_TITLE}
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/products" className="text-slate-300 hover:text-cyan-400 transition">Products</Link>
            <Link href="/admin/login" className="text-slate-300 hover:text-cyan-400 transition">Admin</Link>
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-slate-300 hover:text-cyan-400 transition" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center cart-count">0</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Hacking Tools & Security Solutions
        </h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Professional-grade penetration testing tools, security software, and resources for ethical hackers and security professionals
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/products">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg">
              Shop Now
            </Button>
          </Link>
          <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-6 text-lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <Zap className="w-12 h-12 text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
            <p className="text-slate-400">Instant access to digital tools and resources</p>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <Lock className="w-12 h-12 text-green-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Secure Transactions</h3>
            <p className="text-slate-400">Protected payments and data security</p>
          </Card>
          <Card className="bg-slate-800 border-slate-700 p-6">
            <Shield className="w-12 h-12 text-cyan-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Expert Support</h3>
            <p className="text-slate-400">24/7 customer support and documentation</p>
          </Card>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Browse Categories</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.name} href={`/products?category=${cat.name}`}>
              <Card className="bg-slate-800 border-slate-700 p-6 text-center hover:border-cyan-400 hover:bg-slate-700 transition cursor-pointer">
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
                <p className="text-slate-400 text-sm">{cat.count} items</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Featured Products</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`}>
              <Card className="bg-slate-800 border-slate-700 overflow-hidden hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition cursor-pointer">
                <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-8 text-center text-5xl">
                  {product.image}
                </div>
                <div className="p-4">
                  <p className="text-cyan-400 text-sm font-semibold">{product.category}</p>
                  <h3 className="text-white font-bold text-lg mb-2">{product.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-cyan-400">
                      {product.price === 0 ? "Free" : `$${product.price}`}
                    </span>
                    <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600">
                      View
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 py-16 my-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-blue-100 mb-8">Explore our complete catalog of hacking tools and security solutions</p>
          <Link href="/products">
            <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-semibold">
              Browse All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">About Us</h4>
              <p className="text-slate-400 text-sm">Your trusted source for professional hacking and security tools</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Categories</h4>
              <ul className="text-slate-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-cyan-400">Penetration Testing</a></li>
                <li><a href="#" className="hover:text-cyan-400">Network Tools</a></li>
                <li><a href="#" className="hover:text-cyan-400">Forensics</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="text-slate-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-cyan-400">Contact Us</a></li>
                <li><a href="#" className="hover:text-cyan-400">Documentation</a></li>
                <li><a href="#" className="hover:text-cyan-400">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="text-slate-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-cyan-400">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2025 {APP_TITLE}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
