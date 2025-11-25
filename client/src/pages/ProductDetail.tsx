import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useRoute } from "wouter";
import { ShoppingCart, Shield, Star, ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const [route, params] = useRoute("/product/:id");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const allProducts = [
    { id: 1, name: "Burp Suite Professional", category: "Web Security", price: 399, image: "🔍", description: "Advanced web vulnerability scanner", rating: 4.8, reviews: 156 },
    { id: 2, name: "Metasploit Framework", category: "Penetration Testing", price: 0, image: "⚔️", description: "Comprehensive penetration testing platform", rating: 4.9, reviews: 203 },
    { id: 3, name: "Wireshark Pro", category: "Network Analysis", price: 199, image: "📡", description: "Network protocol analyzer", rating: 4.7, reviews: 98 },
    { id: 4, name: "Kali Linux Suite", category: "Operating System", price: 0, image: "🐉", description: "Complete penetration testing OS", rating: 4.9, reviews: 312 },
  ];

  const product = allProducts.find(p => p.id === parseInt(params?.id || "0"));

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Product not found</p>
          <Link href="/products">
            <Button className="bg-cyan-500 hover:bg-cyan-600">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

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
            <Link href="/products" className="text-slate-300 hover:text-cyan-400 transition">Products</Link>
            <Link href="/admin/login" className="text-slate-300 hover:text-cyan-400 transition">Admin</Link>
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-slate-300 hover:text-cyan-400 transition" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center cart-count">0</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <Link href="/products" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </section>

      {/* Product Detail */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-12 flex items-center justify-center">
            <div className="text-9xl">{product.image}</div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-cyan-400 text-sm font-semibold mb-2">{product.category}</p>
            <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}`} />
                ))}
              </div>
              <span className="text-slate-400">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-5xl font-bold text-cyan-400">
                {product.price === 0 ? "Free" : `$${product.price}`}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-lg mb-8">{product.description}</p>

            {/* Features */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
              <h3 className="text-white font-bold mb-4">Key Features</h3>
              <ul className="space-y-2 text-slate-300">
                <li>✓ Professional-grade tool</li>
                <li>✓ Regular updates and support</li>
                <li>✓ Comprehensive documentation</li>
                <li>✓ Community forum access</li>
              </ul>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-slate-600 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-slate-300 hover:text-white"
                >
                  −
                </button>
                <span className="px-6 py-2 text-white border-l border-r border-slate-600">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-slate-300 hover:text-white"
                >
                  +
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-6 text-lg font-semibold"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {added ? "Added to Cart!" : "Add to Cart"}
              </Button>
            </div>

            {/* Additional Info */}
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-white font-bold mb-4">System Requirements</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><strong>OS:</strong> Windows, macOS, Linux</li>
                <li><strong>RAM:</strong> 4GB minimum, 8GB recommended</li>
                <li><strong>Storage:</strong> 500MB free space</li>
                <li><strong>License:</strong> Single user license</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-white mb-8">Related Products</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {allProducts.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map((related) => (
            <Link key={related.id} href={`/product/${related.id}`}>
              <Card className="bg-slate-800 border-slate-700 overflow-hidden hover:border-cyan-400 transition cursor-pointer">
                <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-8 text-center text-5xl">
                  {related.image}
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold text-sm mb-2">{related.name}</h3>
                  <span className="text-cyan-400 font-bold">
                    {related.price === 0 ? "Free" : `$${related.price}`}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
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
