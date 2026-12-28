import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./Data/products";
import "./App.css";

function App() {
  // Shopping cart state
  const [cartItems, setCartItems] = useState([]);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");
  //select category
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  // Remove product from cart
  const handleRemoveFromCart = (indexToRemove) => {
    setCartItems((prevItems) =>
      prevItems.filter((item, index) => index !== indexToRemove)
    );
  };

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  
  const categories = [
    "All Products",
    "Mobile Covers",
    "Chargers",
    "Earphones",
    "Power Banks",
    "Charging Cables",
    "Screen Guards",
    "Mobile Accessories"
  ];
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.trim().toLowerCase());

  const matchesCategory =
    selectedCategory === "All Products" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  return (
    <div>
      {/* Navbar */}
      <Navbar cartCount={cartItems.length} />

      <div className="container mt-4">

        {/* Website Heading */}
        <h2 className="text-center mb-4">
          Welcome to V.P. Enterprises
        </h2>

        <p className="text-center text-muted mb-4">
          Your One-Stop Shop for Mobile Accessories
        </p>

        {/* Search Box */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search mobile accessories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        {/* Category Section */}
        <div className="mb-4">
          <h4 className="mb-3">Shop by Category</h4>

          <div className="d-flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`btn ${selectedCategory === category
                    ? "btn-primary"
                    : "btn-outline-primary"
                  }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        {/* Product Section */}
        <h3 className="mb-4">Our Products</h3>

        <div className="row">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))
          ) : (
            <p className="text-center text-danger">
              No products found!
            </p>
          )}
        </div>

        {/* Shopping Cart */}
        <div className="mt-5 mb-5">
          <h3 className="mb-3">Shopping Cart 🛒</h3>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cartItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="d-flex justify-content-between align-items-center border rounded p-3 mb-2"
                >
                  <div>
                    <strong>{item.name}</strong>
                    <p className="mb-0">₹{item.price}</p>
                  </div>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemoveFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h4 className="text-success mt-3">
                Total Amount: ₹{totalAmount}
              </h4>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
