
function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">

        <a className="navbar-brand fw-bold" href="/">
          V.P. Enterprises
        </a>

        <span className="text-white">
          🛒 Cart: {cartCount}
        </span>

      </div>
    </nav>
  );
}

export default Navbar;
