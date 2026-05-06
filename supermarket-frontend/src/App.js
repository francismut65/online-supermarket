import { useMemo, useState } from 'react';
import './App.css';

const productCatalog = [
  { id: 1, name: 'Fresh Apples', category: 'Produce', price: 3.99 },
  { id: 2, name: 'Organic Milk', category: 'Dairy', price: 4.49 },
  { id: 3, name: 'Whole Grain Bread', category: 'Bakery', price: 2.99 },
  { id: 4, name: 'Eggs (12 pack)', category: 'Dairy', price: 3.79 },
  { id: 5, name: 'Tomato Soup', category: 'Canned Goods', price: 1.99 },
  { id: 6, name: 'Coffee Beans', category: 'Beverages', price: 8.99 },
];

const categories = ['All', 'Produce', 'Dairy', 'Bakery', 'Canned Goods', 'Beverages'];

function App() {
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState('Ready to manage your supermarket flow.');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [showOffers, setShowOffers] = useState(true);

  const filteredProducts = useMemo(() => {
    return productCatalog.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const addProduct = (product) => {
    setCart((current) => [...current, product]);
    setStatus(`Added ${product.name} to cart.`);
  };

  const removeLast = () => {
    if (cart.length === 0) {
      setStatus('Cart is already empty.');
      return;
    }
    const removed = cart[cart.length - 1];
    setCart((current) => current.slice(0, -1));
    setStatus(`Removed ${removed.name} from cart.`);
  };

  const removeItem = (index) => {
    const product = cart[index];
    setCart((current) => current.filter((_, i) => i !== index));
    setStatus(`Removed ${product.name} from cart.`);
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SAVE10') {
      setDiscount(10);
      setStatus('Coupon applied: 10% off your cart total.');
      return;
    }

    setDiscount(0);
    setStatus('Coupon invalid. Use SAVE10 for 10% off.');
  };

  const scheduleDelivery = () => {
    if (!deliveryDate) {
      setStatus('Choose a delivery date first.');
      return;
    }
    setStatus(`Delivery scheduled for ${deliveryDate}.`);
  };

  const checkout = () => {
    if (cart.length === 0) {
      setStatus('Your cart is empty. Add products to checkout.');
      return;
    }
    setStatus(`Ready to checkout ${cart.length} item(s) with ${discount}% discount.`);
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
    setStatus('Cart cleared and discount removed.');
  };

  const toggleOffers = () => {
    setShowOffers((current) => !current);
    setStatus(showOffers ? 'Offers hidden.' : 'Offers displayed.');
  };

  const fastOrder = () => {
    const defaultItem = productCatalog[0];
    addProduct(defaultItem);
    setStatus(`Fast order placed: ${defaultItem.name}.`);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = (total * (100 - discount)) / 100;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl bg-white p-6 shadow-lg">
          <h1 className="text-4xl font-semibold text-slate-900">Supermarket Dashboard</h1>
          <p className="mt-2 text-slate-600">Browse products, manage your cart, apply coupons, and schedule delivery in one place.</p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <button className="btn-primary" type="button" onClick={fastOrder}>Fast Order</button>
          <button className="btn-secondary" type="button" onClick={removeLast}>Remove Last</button>
          <button className="btn-secondary" type="button" onClick={toggleOffers}>{showOffers ? 'Hide Offers' : 'Show Offers'}</button>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="card lg:col-span-2">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Product Catalog</h2>
                <p className="mt-1 text-slate-600">Search and filter the available supermarket items.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products"
                  className="input-field w-full sm:w-64"
                />
                <select
                  value={activeCategory}
                  onChange={(event) => setActiveCategory(event.target.value)}
                  className="input-field w-full sm:w-48"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {filteredProducts.map((product) => (
                <div key={product.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
                      <p className="text-sm text-slate-600">{product.category}</p>
                    </div>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">${product.price.toFixed(2)}</span>
                  </div>
                  <button
                    type="button"
                    className="mt-4 btn-primary w-full"
                    onClick={() => addProduct(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <div className="col-span-full rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
                  No products found.
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-slate-900">Quick Cart</h2>
            <p className="mt-2 text-slate-700">{cart.length} item(s) selected.</p>
            <div className="mt-4 space-y-3">
              {cart.slice(0, 5).map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm">
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary px-3 py-2"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              {cart.length > 5 && (
                <p className="text-sm text-slate-500">Showing first 5 items. Total {cart.length} items.</p>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <div className="card xl:col-span-2">
            <h2 className="text-xl font-semibold text-slate-900">Cart & Delivery</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Delivery Date</label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(event) => setDeliveryDate(event.target.value)}
                  className="input-field mt-2 w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Coupon Code</label>
                <div className="mt-2 flex gap-3">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(event) => setCoupon(event.target.value)}
                    placeholder="Enter coupon"
                    className="input-field flex-1"
                  />
                  <button type="button" className="btn-primary" onClick={applyCoupon}>Apply</button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" className="btn-primary" onClick={checkout}>Checkout</button>
                <button type="button" className="btn-secondary" onClick={scheduleDelivery}>Schedule Delivery</button>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold text-slate-900">Order Summary</h2>
            <div className="mt-4 space-y-2 text-slate-700">
              <div className="flex items-center justify-between">
                <span>Items</span>
                <span>{cart.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Discount</span>
                <span>{discount}%</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex items-center justify-between font-semibold text-slate-900">
                <span>Total</span>
                <span>${discountedTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="text-xl font-semibold text-slate-900">Status</h2>
          <p className="mt-3 text-slate-700">{status}</p>
        </section>
      </div>
    </div>
  );
}

export default App;
