import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ShoppingCart, Shield, Trash2, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

export default function Cart() {
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
  }, []);

  const removeItem = (id: number) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    const updated = cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    );
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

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
              <ShoppingCart className="w-6 h-6 text-cyan-400" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-white mb-2">Shopping Cart</h1>
        <p className="text-slate-400">{cartItems.length} items in cart</p>
      </section>

      {/* Cart Content */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <Card className="bg-slate-800 border-slate-700 p-12 text-center">
                <ShoppingCart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
                <p className="text-slate-400 mb-6">Start shopping to add items to your cart</p>
                <Link href="/products">
                  <Button className="bg-cyan-500 hover:bg-cyan-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Continue Shopping
                  </Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="bg-slate-800 border-slate-700 p-6">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded p-6 text-4xl flex-shrink-0">
                        {item.image}
                      </div>

                      {/* Product Details */}
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="text-cyan-400 text-sm font-semibold">{item.category}</p>
                            <h3 className="text-white font-bold text-lg">{item.name}</h3>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-slate-400 hover:text-red-400 transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        <p className="text-slate-400 text-sm mb-4">{item.description}</p>

                        {/* Quantity and Price */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-slate-600 rounded">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-3 py-1 text-slate-300 hover:text-white"
                            >
                              −
                            </button>
                            <span className="px-4 py-1 text-white border-l border-r border-slate-600">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-3 py-1 text-slate-300 hover:text-white"
                            >
                              +
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-slate-400 text-sm">
                              {item.price === 0 ? "Free" : `$${item.price}`} each
                            </p>
                            <p className="text-2xl font-bold text-cyan-400">
                              {item.price === 0 ? "Free" : `$${(item.price * item.quantity).toFixed(2)}`}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="lg:col-span-1">
              <Card className="bg-slate-800 border-slate-700 p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 border-b border-slate-700 pb-6">
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-white">Total</span>
                  <span className="text-3xl font-bold text-cyan-400">${total.toFixed(2)}</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-6 text-lg font-semibold mb-3">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link href="/products">
                  <Button variant="outline" className="w-full border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900">
                    Continue Shopping
                  </Button>
                </Link>

                {/* Promo Code */}
                <div className="mt-6 pt-6 border-t border-slate-700">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 mb-2"
                  />
                  <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                    Apply Code
                  </Button>
                </div>
              </Card>
            </div>
          )}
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
