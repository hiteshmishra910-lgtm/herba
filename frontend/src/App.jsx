
import { useState } from "react";
import {
  Leaf, Search, ShoppingBag, Heart, X,
  ArrowRight, Star, Bot, Send, Truck, ShieldCheck,
  Sprout, Plus
} from "lucide-react";
import "./App.css";
import AdminDashboard from "./AdminDashboard";

const products = [
  { id: 1, name: "Premium Almonds", category: "Dry Fruits", price: 499, old: 599, weight: "250g", image: "photo-1508061253366-f7da158b6d46", tag: "Bestseller" },
  { id: 2, name: "Royal Cashews", category: "Dry Fruits", price: 399, old: 459, weight: "250g", image: "photo-1563412885-139e4045eb4c", tag: "Popular" },
  { id: 3, name: "Golden Turmeric", category: "Spices", price: 149, old: 199, weight: "200g", image: "photo-1615485500834-bc10199bc727", tag: "Natural" },
  { id: 4, name: "Green Pistachios", category: "Dry Fruits", price: 449, old: 549, weight: "200g", image: "photo-1615485500704-8e990f9900f8", tag: "Premium" },
  { id: 5, name: "Green Cardamom", category: "Spices", price: 299, old: 359, weight: "100g", image: "photo-1596040033229-a9821ebd058d", tag: "Bestseller" },
  { id: 6, name: "Premium Raisins", category: "Dry Fruits", price: 199, old: 249, weight: "250g", image: "photo-1596591606975-97ee5cef3a1e", tag: "Fresh Pick" }
];

const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

// CUSTOMER STOREFRONT

function Storefront() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Namaste! Welcome to HERBA. 🌿 Ask me about our spices and dry fruits."
    }
  ]);

  const filteredProducts = products.filter((product) =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  function addToCart(product) {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === product.id);

      if (found) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...oldCart, { ...product, qty: 1 }];
    });

    setShowCart(true);
  }

  function changeQty(id, amount) {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function toggleWishlist(id) {
    setWishlist((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  }

  function sendMessage(e) {
    e.preventDefault();

    if (!question.trim()) return;

    const q = question.trim();

    let answer =
      "I can help you explore our products, prices and categories. What would you like to know?";

    if (/almond|badam|dry fruit|cashew|pista/i.test(q)) {
      answer =
        "Explore our Dry Fruits collection! We have premium almonds, cashews, pistachios and raisins. 🌰";
    } else if (/spice|masala|turmeric|haldi|cardamom/i.test(q)) {
      answer =
        "Our Spices collection includes golden turmeric and aromatic cardamom. Explore the collection for more!";
    } else if (/price|offer|discount/i.test(q)) {
      answer =
        "Our demo store has special offers on selected products. Check the product cards for prices!";
    } else if (/delivery|shipping/i.test(q)) {
      answer =
        "HERBA demo offers free shipping on orders above ₹999.";
    }

    setMessages((old) => [
      ...old,
      { from: "user", text: q },
      { from: "bot", text: answer }
    ]);

    setQuestion("");
  }

  return (
    <div className="herba">

      <div className="announcement">
        <Leaf size={14} />
        PURE INGREDIENTS. HONEST GOODNESS.
        <span> | FREE DELIVERY ABOVE ₹999</span>
      </div>

      <header className="header">

        <a href="#home" className="logo">
          <Leaf size={27} />
          <span>
            HERBA
            <small>NATURE'S FINEST PANTRY</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#shop" onClick={() => setCategory("All")}>Shop All</a>
          <a href="#shop" onClick={() => setCategory("Spices")}>Spices</a>
          <a href="#shop" onClick={() => setCategory("Dry Fruits")}>Dry Fruits</a>
          <a href="#about">Our Story</a>
        </nav>

        <div className="header-actions">

          <div className="search-box">
            <Search size={17} />
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            />
          </div>

          <button
            className="icon-button"
            onClick={() => alert(`Wishlist: ${wishlist.length} products`)}
          >
            <Heart size={21} />
            {wishlist.length > 0 && (
              <span className="count">{wishlist.length}</span>
            )}
          </button>

          <button
            className="icon-button"
            onClick={() => setShowCart(true)}
          >
            <ShoppingBag size={21} />
            <span className="count">{cartCount}</span>
          </button>

        </div>
      </header>

      <main>

        <section className="hero" id="home">

          <div className="hero-content">

            <span className="eyebrow">
              ✦ THE ART OF EATING WELL
            </span>

            <h1>
              Nature's finest.
              <br />
              <em>Delivered fresh.</em>
            </h1>

            <p>
              Discover handpicked spices and premium dry fruits,
              bringing authentic flavour and natural goodness to your pantry.
            </p>

            <div className="hero-buttons">

              <a href="#shop" className="primary-button">
                EXPLORE COLLECTION <ArrowRight size={17} />
              </a>

              <a href="#about" className="outline-button">
                OUR STORY
              </a>

            </div>

            <div className="hero-trust">
              <span><ShieldCheck size={17} /> Quality Selected</span>
              <span><Sprout size={17} /> Natural Goodness</span>
            </div>

          </div>

          <div className="hero-image">
            <div className="hero-image-inner" />
            <div className="hero-stamp">
              <Leaf size={25} />
              PURE
              <br />
              GOODNESS
            </div>
          </div>

        </section>

        <section className="benefits">

          <div>
            <Truck />
            <span><b>Free Shipping</b><small>Above ₹999</small></span>
          </div>

          <div>
            <ShieldCheck />
            <span><b>Quality Assured</b><small>Carefully selected</small></span>
          </div>

          <div>
            <Sprout />
            <span><b>Natural Goodness</b><small>For everyday living</small></span>
          </div>

          <div>
            <Heart />
            <span><b>Made with Care</b><small>From our pantry to yours</small></span>
          </div>

        </section>

        <section className="categories-section">

          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OUR PANTRY</span>
              <h2>Shop by category</h2>
            </div>
          </div>

          <div className="category-grid">

            <button
              className="category-card spice-card"
              onClick={() => {
                setCategory("Spices");
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <span>01 / THE FLAVOUR COLLECTION</span>
              <h3>Authentic<br />Spices</h3>
              <b>EXPLORE <ArrowRight size={16} /></b>
            </button>

            <button
              className="category-card nuts-card"
              onClick={() => {
                setCategory("Dry Fruits");
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <span>02 / NATURE'S TREASURES</span>
              <h3>Premium<br />Dry Fruits</h3>
              <b>EXPLORE <ArrowRight size={16} /></b>
            </button>

          </div>
        </section>

        <section className="products-section" id="shop">

          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Our best sellers</h2>
              <p>Good ingredients make great memories.</p>
            </div>
          </div>

          <div className="filter-row">

            {["All", "Spices", "Dry Fruits"].map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <div className="product-grid">

            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>

                <div className="product-image">

                  <img
                    src={imageUrl(product.image)}
                    alt={product.name}
                  />

                  <span className="product-tag">{product.tag}</span>

                  <button
                    className={
                      wishlist.includes(product.id)
                        ? "wish active"
                        : "wish"
                    }
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={19}
                      fill={
                        wishlist.includes(product.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={16} /> ADD TO CART
                  </button>

                </div>

                <div className="product-info">
                  <span>{product.category} · {product.weight}</span>
                  <h3>{product.name}</h3>

                  <div className="rating">
                    <Star size={14} fill="currentColor" />
                    4.9
                    <small>Customer favourite</small>
                  </div>

                  <div className="price">
                    ₹{product.price}
                    <del>₹{product.old}</del>
                  </div>
                </div>

              </article>
            ))}

            {filteredProducts.length === 0 && (
              <p>No products found.</p>
            )}

          </div>
        </section>

        <section className="story-section" id="about">

          <div className="story-image" />

          <div className="story-content">
            <span className="eyebrow">A THOUGHTFUL WAY OF LIVING</span>

            <h2>
              Good food begins
              <br />
              with <em>good choices.</em>
            </h2>

            <p>
              At HERBA, we believe the simplest ingredients can create
              beautiful experiences. Our collection celebrates the richness
              of spices and dry fruits.
            </p>

            <a href="#shop" className="primary-button">
              DISCOVER HERBA <ArrowRight size={16} />
            </a>
          </div>

        </section>

        <section className="newsletter">

          <span className="eyebrow">
            A LITTLE GOODNESS IN YOUR INBOX
          </span>

          <h2>Stay close to nature.</h2>

          <p>
            Get product updates, pantry inspiration and special offers.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for joining HERBA! This is a demo subscription.");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">
              SUBSCRIBE <ArrowRight size={16} />
            </button>
          </form>

        </section>

      </main>

      <footer className="footer">
        <div className="footer-logo">
          <Leaf size={25} /> HERBA
        </div>

        <p>Bringing nature's finest to your everyday pantry.</p>
        <small>© 2026 HERBA. DEMO STORE.</small>
      </footer>

      {/* HERBA AI CHATBOT */}

      <button
        className="chat-launcher"
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? <X /> : <Bot />}
        {chatOpen ? "Close" : "Ask HERBA AI"}
      </button>

      {chatOpen && (

        <div className="chat-panel">

          <div className="chat-header">
            <div>
              <Bot size={23} />
              <span>
                <b>HERBA AI</b>
                <small>Shopping Assistant · Demo</small>
              </span>
            </div>

            <button onClick={() => setChatOpen(false)}>
              <X />
            </button>
          </div>

          <div className="chat-messages">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${message.from}`}
              >
                {message.text}
              </div>
            ))}

          </div>

          <form className="chat-input" onSubmit={sendMessage}>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about our products..."
            />

            <button type="submit">
              <Send size={18} />
            </button>
          </form>

        </div>
      )}

      {/* SHOPPING CART */}

      {showCart && (

        <div
          className="cart-overlay"
          onClick={() => setShowCart(false)}
        >

          <div
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="cart-heading">
              <h2>Your Shopping Bag</h2>

              <button onClick={() => setShowCart(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (

              <p className="empty-cart">
                Your shopping bag is empty.
              </p>

            ) : (

              <>
                {cart.map((item) => (

                  <div className="cart-item" key={item.id}>

                    <img
                      src={imageUrl(item.image)}
                      alt={item.name}
                    />

                    <div>
                      <b>{item.name}</b>
                      <p>₹{item.price}</p>

                      <div className="quantity">
                        <button onClick={() => changeQty(item.id, -1)}>
                          −
                        </button>

                        {item.qty}

                        <button onClick={() => changeQty(item.id, 1)}>
                          +
                        </button>
                      </div>
                    </div>

                  </div>

                ))}

                <div className="cart-total">
                  <span>Total</span>
                  <b>₹{cartTotal}</b>
                </div>

                <button
                  className="checkout-button"
                  onClick={() =>
                    alert("Demo checkout will be added in our next step!")
                  }
                >
                  PROCEED TO CHECKOUT <ArrowRight size={17} />
                </button>

              </>

            )}

          </div>
        </div>
      )}

    </div>
  );
}

// ADMIN CRM + CUSTOMER WEBSITE ROUTING

function App() {
  const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

  return isAdmin ? <AdminDashboard /> : <Storefront />;
}

export default App;
