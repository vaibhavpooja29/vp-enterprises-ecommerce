
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow-sm">

        <img
          src={product.image}
          className="card-img-top product-image"
          alt={product.name}
        />

        <div className="card-body text-center">

          <h5 className="card-title">
            {product.name}
          </h5>

          <p className="card-text">
            Category: {product.category}
          </p>

          <h5 className="text-success">
            ₹{product.price}
          </h5>

          <button
            className="btn btn-primary"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;
