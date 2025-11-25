import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Shield, Search, Filter } from "lucide-react";
import { useState, useMemo } from "react";

export default function Products() {
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const allProducts = [
    { id: 1, name: "Burp Suite Professional", category: "Web Security", price: 399, image: "🔍", description: "Advanced web vulnerability scanner" },
    { id: 2, name: "Metasploit Framework", category: "Penetration Testing", price: 0, image: "⚔️", description: "Comprehensive penetration testing platform" },
    { id: 3, name: "Wireshark Pro", category: "Network Analysis", price: 199, image: "📡", description: "Network protocol analyzer" },
    { id: 4, name: "Kali Linux Suite", category: "Operating System", price: 0, image: "🐉", description: "Complete penetration testing OS" },
    { id: 5, name: "Nmap Security Scanner", category: "Network Analysis", price: 0, image: "🎯", description: "Network mapping and host discovery" },
    { id: 6, name: "Hashcat", category: "Cryptography", price: 0, image: "🔐", description: "Advanced password recovery" },
    { id: 7, name: "John the Ripper", category: "Cryptography", price: 0, image: "🔑", description: "Password cracking tool" },
    { id: 8, name: "SQLmap", category: "Web Security", price: 0, image: "💾", description: "SQL injection detection and exploitation" },
    { id: 9, name: "Aircrack-ng", category: "Network Analysis", price: 0, image: "📶", description: "WiFi security auditing suite" },
    { id: 10, name: "Ghidra", category: "Reverse Engineering", price: 0, image: "🔧", description: "Software reverse engineering framework" },
    { id: 11, name: "IDA Pro", category: "Reverse Engineering", price: 699, image: "🔬", description: "Interactive disassembler and debugger" },
    { id: 12, name: "Volatility Framework", category: "Forensics", price: 0, image: "🧊", description: "Memory forensics analysis tool" },
  ];

  const categories = ["All", "Web Security", "Penetration Testing", "Network Analysis", "Cryptography", "Reverse Engineering", "Forensics", "Operating System"];

  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:text-cyan-400 transition">
            <Shield className="w-6 h-6 text-cyan-400" />
            Hacking Shop
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/products" className="text-cyan-400 font-semibold">Products</Link>
            <Link href="/admin/login" className="text-slate-300 hover:text-cyan-400 transition">Admin</Link>
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-slate-300 hover:text-cyan-400 transition" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center cart-count">0</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">Products & Tools</h1>
        <p className="text-slate-400">Browse our complete catalog of hacking and security tools</p>
      </section>

      {/* Search and Filters */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Category Filter */}
            <div>
              <label className="text-white font-semibold mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded transition ${
                      selectedCategory === cat
                        ? "bg-cyan-500 text-white"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="text-white font-semibold mb-3 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No products found matching your criteria</p>
          </div>
        ) : (
          <>
            <p className="text-slate-400 mb-6">Showing {filteredProducts.length} products</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="bg-slate-800 border-slate-700 overflow-hidden hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition cursor-pointer h-full flex flex-col">
                    <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-8 text-center text-5xl flex-shrink-0">
                      {product.image}
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <p className="text-cyan-400 text-sm font-semibold">{product.category}</p>
                      <h3 className="text-white font-bold text-lg mb-2">{product.name}</h3>
                      <p className="text-slate-400 text-sm mb-4 flex-grow">{product.description}</p>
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
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-700 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400">
          <p>&copy; 2025 Hacking Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
