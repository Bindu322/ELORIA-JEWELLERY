import { useState, useEffect } from 'react';
import './App.css';
import Admin from './Admin';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
const [paymentMethod, setPaymentMethod] = useState('UPI');
const [orderPlaced, setOrderPlaced] = useState(false);
const [paymentProcessing, setPaymentProcessing] = useState(false);
const [orderId, setOrderId] = useState('');  
const [search, setSearch] = useState('');
const [category, setCategory] = useState('All');
const [sort, setSort] = useState('default');
const [selectedProduct, setSelectedProduct] = useState(null);
const [selectedImage, setSelectedImage] = useState(null);
const [showLogin, setShowLogin] = useState(false);
const [showRegister, setShowRegister] = useState(false);
const [dbProducts, setDbProducts] = useState([]);
const [showAdmin, setShowAdmin] = useState(false);
useEffect(() => {
  fetch('https://eloria-jewellery.onrender.com/api/products')
    .then(response => response.json())
    .then(data => {
      const formattedProducts = data.map(product => ({
        ...product,
        image: product.imageUrl,
        images: [product.imageUrl]
      }));

      setDbProducts(formattedProducts);
    })
    .catch(error => console.error('Error fetching products:', error));
}, []);

  const collections = [
    { name: 'Gold Jewellery', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700', description: 'Radiance in every detail' },
    { name: 'Diamond Jewellery', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700', description: 'Brilliance that lasts forever' },
    { name: 'Silver Jewellery', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700', description: 'Subtle, timeless elegance' }
  ];

 const products = [
  {
    id: 1,
    name: 'Golden Elegance Necklace',
    price: 24999,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700'
    ]
  },
  {
    id: 2,
    name: 'Classic Gold Earrings',
    price: 12499,
    category: 'Gold',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700'
    ]
  },
  {
    id: 3,
    name: 'Diamond Glow Ring',
    price: 32999,
    category: 'Diamond',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=700'
    ]
  },
  {
    id: 4,
    name: 'Silver Charm Bracelet',
    price: 8999,
    category: 'Silver',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700'
    ]
  }
];
const allProducts = [
  ...dbProducts.map(product => ({
    ...product,
    id: `db-${product.id}`
  })),
  ...products.filter(product =>
    !dbProducts.some(dbProduct =>
      dbProduct.name.toLowerCase() === product.name.toLowerCase()
    )
  )
];
const filteredProducts = allProducts
  .filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter(product =>
    category === 'All' || product.category === category
  )
  .sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    return 0;
  });

  function addToCart(product) {
    setCart((previousCart) => {
      const existing = previousCart.find(item => item.id === product.id);

      if (existing) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    alert(product.name + ' added to your bag!');
  }

  function toggleWishlist(product) {
    const alreadyAdded = wishlist.some(item => item.id === product.id);

    if (alreadyAdded) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  }
  if (showAdmin) {
  return <Admin onBack={() => setShowAdmin(false)} />;
}

  return (
    <div className="store">
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹5,000
      </div>

      <header className="navbar">
        <div className="logo">ELORIALS</div>

        <nav>
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#products">Jewellery</a>
          <a href="#about">Our Story</a>
          
        </nav>


        <div className="nav-icons">
          <a href="#products">Search</a>
          <a href="#wishlist">♡ Wishlist ({wishlist.length})</a>
          <a href="#cart">Bag ({cart.reduce((total, item) => total + item.quantity, 0)})</a>
        
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE ART OF FINE JEWELLERY</p>
            <h1>Elegance that<br />lasts forever.</h1>
            <p>Discover jewellery that celebrates your individuality, crafted to become a part of your story.</p>
            <a className="gold-button" href="#collections">EXPLORE COLLECTION</a>
          </div>
        </section>

        <section className="intro" id="about">
          <p className="eyebrow">A WORLD OF ELEGANCE</p>
          <h2>Beauty is in every detail.</h2>
          <p>At ELORIA, every piece tells a story of grace, craftsmanship and timeless beauty.</p>
        </section>
        <section className="section" id="collections">
          <div className="section-heading">
            <p className="eyebrow">DISCOVER ELORIALS</p>
            <h2>Our Collections</h2>
            <p>Find the perfect expression of you.</p>
          </div>

          <div className="collection-grid">
            {collections.map(item => (
              <article className="collection-card" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="collection-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <a href="#products">DISCOVER MORE →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="section-heading">
            <p className="eyebrow">HANDPICKED FOR YOU</p>
            <h2>Featured Pieces</h2>
            <p>Timeless designs, made to be treasured.</p>
          </div>
          <div className="shop-controls">
  <input
    type="text"
    placeholder="Search jewellery..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="All">All Jewellery</option>
    <option value="Gold">Gold</option>
    <option value="Diamond">Diamond</option>
    <option value="Silver">Silver</option>
  </select>

  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
  >
    <option value="default">Sort By</option>
    <option value="low">Price: Low to High</option>
    <option value="high">Price: High to Low</option>
  </select>
</div>

          <div className="product-grid">
  {filteredProducts.map(product => (
    <article className="product-card" key={product.id}>

      <img
        src={product.image}
        alt={product.name}
       onClick={() => {
  setSelectedProduct(product);
  setSelectedImage(product.images[0]);
}}
        style={{ cursor: 'pointer' }}
      />

      <button
        className="wishlist-button"
        onClick={() => toggleWishlist(product)}
      >
        {wishlist.some(item => item.id === product.id) ? '♥' : '♡'}
      </button>

      <h3>{product.name}</h3>

      <p>₹{product.price.toLocaleString('en-IN')}</p>

      <button onClick={() => addToCart(product)}>
        ADD TO BAG
      </button>

    </article>
  ))}
</div>
        </section>

        <section className="section" id="cart">
          <div className="section-heading">
            <p className="eyebrow">YOUR SELECTION</p>
            <h2>Shopping Bag</h2>
          </div>

          {cart.length === 0 ? (
            <p>Your shopping bag is empty.</p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <p>{item.name}</p>
                  <p>₹{item.price.toLocaleString('en-IN')} × {item.quantity}</p>
                  <button onClick={() => setCart(cart.filter(cartItem => cartItem.id !== item.id))}>
                    Remove
                  </button>
                </div>
              ))}

              <h3>
                Total: ₹{cart.reduce((total, item) => total + item.price * item.quantity, 0).toLocaleString('en-IN')}
              </h3>
              <button
  className="gold-button"
  onClick={() => setShowCheckout(true)}
>
  PROCEED TO CHECKOUT
</button>
            </>
          )}
        </section>
       {showCheckout && (
  <section className="checkout-section">
    {!showPayment ? (
      <>
        <h2>ELORIA CHECKOUT</h2>
        <p>Complete your delivery details.</p>

        <h3>
          Order Total: ₹
          {cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
          ).toLocaleString('en-IN')}
        </h3>

        <form onSubmit={(e) => {
          e.preventDefault();
          setShowPayment(true);
        }}>
          <input
            type="text"
            placeholder="Full Name"
            name="fullName"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            name="email"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            name="phone"
            pattern="[0-9]{10}"
            required
          />

          <textarea
            placeholder="Full Delivery Address"
            name="address"
            required
          />

          <button type="submit" className="gold-button">
            CONTINUE TO PAYMENT
          </button>
        </form>
      </>
    ) : paymentProcessing ? (
  <>
    <h2>PROCESSING PAYMENT</h2>
    <p>Please wait while we process your demo payment.</p>
    <p>Payment method: {paymentMethod}</p>

    <button
      className="gold-button"
      onClick={() => {
        setOrderId('EL' + Date.now().toString().slice(-8));
        setPaymentProcessing(false);
        setOrderPlaced(true);
        setShowCheckout(false);
        setShowPayment(false);
        setCart([]);
      }}
    >
      COMPLETE DEMO PAYMENT
    </button>
  </>
) : (
  <>

        <h3>
          Amount: ₹
          {cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
          ).toLocaleString('en-IN')}
        </h3>

        <label>
          <input
            type="radio"
            name="payment"
            value="UPI"
            checked={paymentMethod === 'UPI'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            value="Card"
            checked={paymentMethod === 'Card'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Debit / Credit Card
        </label>

        <label>
          <input
            type="radio"
            name="payment"
            value="COD"
            checked={paymentMethod === 'COD'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash on Delivery
        </label>

        <p>
          Demo payment only. No real money will be charged.
        </p>

        <button
          className="gold-button"
          onClick={() => {
  if (paymentMethod === 'COD') {
    setOrderId('EL' + Date.now().toString().slice(-8));
    setOrderPlaced(true);
    setShowCheckout(false);
    setShowPayment(false);
    setCart([]);
  } else {
    setPaymentProcessing(true);
  }
}}
        >
          {paymentMethod === 'COD'
            ? 'CONFIRM ORDER'
            : 'PAY NOW (DEMO)'}
        </button>

        <button onClick={() => setShowPayment(false)}>
          BACK
        </button>
      </>
    )}
  </section>
)}
{orderPlaced && (
  <section className="checkout-section">
    <h2>THANK YOU FOR SHOPPING WITH ELORIA!</h2>
    <h3>✓ ORDER CONFIRMED</h3>
    <p>Order ID: {orderId}</p>
    <p>Your demo order has been placed successfully.</p>
    <p>Payment method: {paymentMethod}</p>

    <button
      className="gold-button"
      onClick={() => setOrderPlaced(false)}
    >
      CONTINUE SHOPPING
    </button>
  </section>
)}
        <section className="section products-section" id="wishlist">
          <div className="section-heading">
            <p className="eyebrow">YOUR FAVOURITES</p>
            <h2>My Wishlist</h2>
          </div>

          {wishlist.length === 0 ? (
            <p>You haven't saved any jewellery yet.</p>
          ) : (
            wishlist.map(item => (
              <div className="cart-item" key={item.id}>
                <p>{item.name}</p>
                <p>₹{item.price.toLocaleString('en-IN')}</p>
                <button onClick={() => toggleWishlist(item)}>Remove</button>
              </div>
            ))
          )}
        </section>

        <section className="story-banner">
          <p className="eyebrow">MORE THAN JEWELLERY</p>
          <h2>Made for your moments.<br />Treasured for a lifetime.</h2>
          <a className="gold-button" href="#collections">DISCOVER ELORIALS</a>
        </section>
        
      </main>
      {selectedProduct && (
  <div className="product-modal">
    <div className="product-modal-content">

      <button
        className="close-modal"
        onClick={() => setSelectedProduct(null)}
      >
        ✕
      </button>

      <img
      
       src={selectedImage || selectedProduct.image}
        alt={selectedProduct.name}
      />

      <div>
        <p className="eyebrow">ELORIA EXCLUSIVE</p>

        <h2>{selectedProduct.name}</h2>

        <h3>
          ₹{selectedProduct.price.toLocaleString('en-IN')}
        </h3>

        <p>Category: {selectedProduct.category}</p>

        <p>
          A timeless jewellery design crafted to bring
          elegance and brilliance to every occasion.
        </p>

        <button
          className="gold-button"
          onClick={() => addToCart(selectedProduct)}
        >
          ADD TO BAG
        </button>
      </div>

    </div>
  </div>
)}

      {selectedProduct && (
  <div className="product-modal">
    <div className="product-modal-content">
      <button
        className="close-modal"
        onClick={() => setSelectedProduct(null)}
      >
        ✕
      </button>

      <img
       src={selectedImage || selectedProduct.image}
        alt={selectedProduct.name}
      />

      <div>
        <p className="eyebrow">ELORIA EXCLUSIVE</p>
        <h2>{selectedProduct.name}</h2>
        <h3>₹{selectedProduct.price.toLocaleString('en-IN')}</h3>
        <p>Category: {selectedProduct.category}</p>
        <p>
          A timeless jewellery design crafted to bring
          elegance and brilliance to every occasion.
        </p>

        <button
          className="gold-button"
          onClick={() => addToCart(selectedProduct)}
        >
          ADD TO BAG
        </button>
      </div>
    </div>
  </div>
)}

      <footer className="footer">
        <div className="logo">ELORIALS</div>
        <p>Timeless beauty. Eternal brilliance.</p>
        <p>© 2026 ELORIALS. All rights reserved.</p>
        <div className="footer-column">
          <button onClick={() => setShowAdmin(true)}>
  ADMIN PANEL
</button>
  <h3>CUSTOMER SERVICES</h3>

  <button onClick={() => setShowLogin(true)}>
    Login
  </button>

  <button onClick={() => setShowRegister(true)}>
    Register
  </button>
</div>
      </footer>
      {showLogin && (
  <div className="account-modal">
    <div className="account-modal-content">

      <button
        className="account-close"
        onClick={() => setShowLogin(false)}
      >
        ✕
      </button>

      <h2>ELORIA</h2>
      <p className="account-subtitle">WELCOME BACK</p>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Login form submitted!");
      }}>
        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit" className="gold-button">
          SIGN IN
        </button>
      </form>

      <p className="account-switch">
        New to ELORIA?
        <button onClick={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}>
          Create Account
        </button>
      </p>

    </div>
  </div>
)}

{showRegister && (
  <div className="account-modal">
    <div className="account-modal-content">

      <button
        className="account-close"
        onClick={() => setShowRegister(false)}
      >
        ✕
      </button>

      <h2>ELORIA</h2>
      <p className="account-subtitle">CREATE YOUR ACCOUNT</p>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Registration form submitted!");
      }}>

        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          pattern="[0-9]{10}"
          title="Enter a 10-digit phone number"
          required
        />

        <input
          type="password"
          placeholder="Create Password"
          minLength={8}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          minLength={8}
          required
        />

        <button type="submit" className="gold-button">
          CREATE ACCOUNT
        </button>

      </form>

      <p className="account-switch">
        Already have an account?
        <button onClick={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}>
          Login
        </button>
      </p>

    </div>
  </div>
)}
    </div>
  );
}

export default App;