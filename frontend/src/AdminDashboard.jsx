
import { useMemo, useState } from "react";
import {
  LayoutDashboard, Users, ShoppingCart, Package, ChartNoAxesCombined,
  Search, Bell, Settings, Leaf, TrendingUp, IndianRupee,
  Clock, CheckCircle, Menu, X, Download, Eye
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";
import "./AdminDashboard.css";

const initialCustomers = [
  { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", orders: 8, spent: 4599, status: "Active" },
  { id: 2, name: "Priya Verma", email: "priya@gmail.com", orders: 5, spent: 2899, status: "Active" },
  { id: 3, name: "Rahul Patel", email: "rahul@gmail.com", orders: 3, spent: 1799, status: "Active" },
  { id: 4, name: "Ananya Singh", email: "ananya@gmail.com", orders: 2, spent: 999, status: "Inactive" },
  { id: 5, name: "Rohan Mehta", email: "rohan@gmail.com", orders: 6, spent: 3299, status: "Active" }
];

const initialOrders = [
  { id: "HB1001", customer: "Aarav Sharma", date: "14 Dec 2026", amount: 1299, status: "Delivered" },
  { id: "HB1002", customer: "Priya Verma", date: "14 Dec 2026", amount: 899, status: "Processing" },
  { id: "HB1003", customer: "Rahul Patel", date: "13 Dec 2026", amount: 1599, status: "Pending" },
  { id: "HB1004", customer: "Ananya Singh", date: "13 Dec 2026", amount: 699, status: "Delivered" },
  { id: "HB1005", customer: "Rohan Mehta", date: "12 Dec 2026", amount: 2199, status: "Processing" }
];

const initialProducts = [
  { id: 1, name: "Premium Almonds", category: "Dry Fruits", price: 499, stock: 45 },
  { id: 2, name: "Royal Cashews", category: "Dry Fruits", price: 399, stock: 8 },
  { id: 3, name: "Golden Turmeric", category: "Spices", price: 149, stock: 62 },
  { id: 4, name: "Green Pistachios", category: "Dry Fruits", price: 449, stock: 5 },
  { id: 5, name: "Green Cardamom", category: "Spices", price: 299, stock: 28 }
];

const salesData = [
  { day: "Mon", sales: 4200, orders: 12 },
  { day: "Tue", sales: 5800, orders: 17 },
  { day: "Wed", sales: 3900, orders: 10 },
  { day: "Thu", sales: 7200, orders: 22 },
  { day: "Fri", sales: 6100, orders: 19 },
  { day: "Sat", sales: 9200, orders: 29 },
  { day: "Sun", sales: 7800, orders: 24 }
];

const categoryData = [
  { name: "Dry Fruits", value: 58 },
  { name: "Spices", value: 42 }
];

const colors = ["#355b40", "#c4a66b"];

function AdminDashboard() {
  const [page, setPage] = useState("Overview");
  const [customers] = useState(initialCustomers);
  const [orders, setOrders] = useState(initialOrders);
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filteredCustomers = useMemo(() =>
    customers.filter((c) =>
      `${c.name} ${c.email}`.toLowerCase().includes(search.toLowerCase())
    ), [customers, search]);

  const filteredOrders = useMemo(() =>
    orders.filter((o) =>
      (statusFilter === "All" || o.status === statusFilter) &&
      `${o.id} ${o.customer}`.toLowerCase().includes(search.toLowerCase())
    ), [orders, statusFilter, search]);

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Customers", icon: Users },
    { name: "Orders", icon: ShoppingCart },
    { name: "Products", icon: Package },
    { name: "Analytics", icon: ChartNoAxesCombined }
  ];

  const stats = [
    { label: "Total Revenue", value: "₹2,48,590", change: "+12.8%", icon: IndianRupee },
    { label: "Total Orders", value: "1,284", change: "+8.2%", icon: ShoppingCart },
    { label: "Total Customers", value: "856", change: "+15.3%", icon: Users },
    { label: "Pending Orders", value: "24", change: "Needs attention", icon: Clock }
  ];

  function updateOrderStatus(id, status) {
    setOrders((old) => old.map((order) =>
      order.id === id ? { ...order, status } : order
    ));
  }

  function updateStock(id, amount) {
    setProducts((old) => old.map((product) =>
      product.id === id ? { ...product, stock: Math.max(0, product.stock + amount) } : product
    ));
  }

  function exportCustomers() {
    const csv = [
      "Name,Email,Orders,Total Spent,Status",
      ...customers.map(c => `${c.name},${c.email},${c.orders},${c.spent},${c.status}`)
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "herba-customers-demo.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function renderOverview() {
    return (
      <>
        <div className="crm-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div className="crm-stat" key={stat.label}>
                <div className="crm-stat-top">
                  <span>{stat.label}</span>
                  <div className="crm-stat-icon"><Icon size={19} /></div>
                </div>
                <h2>{stat.value}</h2>
                <small>{stat.change}</small>
              </div>
            );
          })}
        </div>

        <div className="crm-chart-grid">
          <div className="crm-card sales-card">
            <div className="crm-card-heading">
              <div><h3>Sales Overview</h3><p>Weekly sales performance · Demo data</p></div>
              <span className="crm-period">Last 7 days</span>
            </div>
            <div className="sales-chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#537b5c" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#537b5c" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eceee8" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#90998d", fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#90998d", fontSize: 10 }} />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString("en-IN")}`} />
                  <Area type="monotone" dataKey="sales" stroke="#42694b" strokeWidth={3} fill="url(#salesGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="crm-card category-card">
            <div className="crm-card-heading">
              <div><h3>Sales by Category</h3><p>Product distribution · Demo</p></div>
            </div>
            <div className="category-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={5}>
                    {categoryData.map((entry, index) => <Cell key={entry.name} fill={colors[index]} />)}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="category-legend">
              <span><i style={{ background: colors[0] }} /> Dry Fruits <b>58%</b></span>
              <span><i style={{ background: colors[1] }} /> Spices <b>42%</b></span>
            </div>
          </div>
        </div>

        <div className="crm-card table-card">
          <div className="crm-card-heading">
            <div><h3>Recent Orders</h3><p>Latest customer transactions · Demo records</p></div>
            <button className="crm-text-button" onClick={() => setPage("Orders")}>View all <span>→</span></button>
          </div>
          {renderOrdersTable(orders.slice(0, 4))}
        </div>
      </>
    );
  }

  function renderOrdersTable(rows) {
    return (
      <div className="crm-table-wrap">
        <table className="crm-table">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
          <tbody>
            {rows.map((order) => (
              <tr key={order.id}>
                <td className="crm-order-id">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>₹{order.amount.toLocaleString("en-IN")}</td>
                <td><span className={`crm-status ${order.status.toLowerCase()}`}>{order.status}</span></td>
                <td>
                  <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)}>
                    <option>Pending</option><option>Processing</option><option>Delivered</option><option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan="6">No orders found.</td></tr>}
          </tbody>
        </table>
      </div>
    );
  }

  function renderCustomers() {
    return (
      <div className="crm-card table-card">
        <div className="crm-card-heading">
          <div><h3>Customer Management</h3><p>Manage your HERBA customer relationships · Demo records</p></div>
          <button className="crm-action-button" onClick={exportCustomers}><Download size={16} /> Export CSV</button>
        </div>
        <div className="crm-toolbar">
          <div className="crm-search"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers by name or email..." /></div>
        </div>
        <div className="crm-table-wrap">
          <table className="crm-table">
            <thead><tr><th>Customer</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Status</th><th>Details</th></tr></thead>
            <tbody>
              {filteredCustomers.map((c) => (
                <tr key={c.id}>
                  <td><b>{c.name}</b></td><td>{c.email}</td><td>{c.orders}</td>
                  <td>₹{c.spent.toLocaleString("en-IN")}</td>
                  <td><span className={`crm-status ${c.status.toLowerCase()}`}>{c.status}</span></td>
                  <td><button className="crm-eye" onClick={() => setSelectedCustomer(c)}><Eye size={17} /></button></td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && <tr><td colSpan="6">No customers found.</td></tr>}
            </tbody>
          </table>
        </div>
        {selectedCustomer && (
          <div className="crm-modal-backdrop" onClick={() => setSelectedCustomer(null)}>
            <div className="crm-modal" onClick={(e) => e.stopPropagation()}>
              <button className="crm-modal-close" onClick={() => setSelectedCustomer(null)}><X /></button>
              <h3>Customer Profile</h3>
              <h2>{selectedCustomer.name}</h2>
              <p>{selectedCustomer.email}</p>
              <div className="crm-profile-stats">
                <span><b>{selectedCustomer.orders}</b>Orders</span>
                <span><b>₹{selectedCustomer.spent.toLocaleString("en-IN")}</b>Total Spent</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  function renderOrders() {
    return (
      <div className="crm-card table-card">
        <div className="crm-card-heading">
          <div><h3>Order Management</h3><p>Track and update demo orders</p></div>
        </div>
        <div className="crm-toolbar">
          <div className="crm-search"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order or customer..." /></div>
          <select className="crm-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All</option><option>Pending</option><option>Processing</option><option>Delivered</option><option>Cancelled</option>
          </select>
        </div>
        {renderOrdersTable(filteredOrders)}
      </div>
    );
  }

  function renderProducts() {
    return (
      <div className="crm-card table-card">
        <div className="crm-card-heading">
          <div><h3>Product Inventory</h3><p>Monitor stock levels and product prices · Demo data</p></div>
        </div>
        <div className="crm-table-wrap">
          <table className="crm-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Inventory Action</th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td><b>{p.name}</b></td><td>{p.category}</td><td>₹{p.price}</td>
                  <td><span className={p.stock < 10 ? "crm-low-stock" : ""}>{p.stock} units</span></td>
                  <td><div className="crm-stock-actions">
                    <button onClick={() => updateStock(p.id, -1)} disabled={p.stock === 0}>−</button>
                    <button onClick={() => updateStock(p.id, 1)}>+</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  function renderAnalytics() {
    return (
      <>
        <div className="crm-stats">
          <div className="crm-stat"><span>Website Visitors</span><h2>12,840</h2><small>Demo metric</small></div>
          <div className="crm-stat"><span>Page Views</span><h2>38,420</h2><small>Demo metric</small></div>
          <div className="crm-stat"><span>Conversion Rate</span><h2>3.8%</h2><small>Demo metric</small></div>
          <div className="crm-stat"><span>Avg. Order Value</span><h2>₹1,240</h2><small>Demo metric</small></div>
        </div>
        <div className="crm-card analytics-note">
          <ChartNoAxesCombined size={35} />
          <h3>HERBA Website Analytics</h3>
          <p>These are sample figures for the presentation demo. Google Analytics 4 has not been connected yet, so these are not live visitor or sales measurements.</p>
          <div className="crm-ga-steps">
            <b>Actual GA4 integration will include:</b>
            <span>• Website visitor tracking</span>
            <span>• Page views and traffic sources</span>
            <span>• Add-to-cart and checkout events</span>
            <span>• Purchase and revenue events</span>
          </div>
        </div>
      </>
    );
  }

  const descriptions = {
    Overview: "Here's what's happening with your store today.",
    Customers: "Build better relationships with your customers.",
    Orders: "Track and manage your customer orders.",
    Products: "Manage your spices and dry fruits inventory.",
    Analytics: "Understand your HERBA store performance."
  };

  return (
    <div className="crm-app">
      <aside className={`crm-sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="crm-brand"><Leaf size={27} /><span>HERBA<small>ADMIN STUDIO</small></span></div>
        <div className="crm-menu-label">WORKSPACE</div>
        <nav>
          {navItems.map(({ name, icon: Icon }) => (
            <button key={name} className={page === name ? "crm-nav active" : "crm-nav"} onClick={() => { setPage(name); setSearch(""); setMobileMenu(false); }}>
              <Icon size={19} /> {name}
            </button>
          ))}
        </nav>
        <div className="crm-sidebar-bottom">
          <div className="crm-help"><Leaf size={20} /><b>Grow with HERBA</b><small>Your demo admin workspace</small></div>
          <button className="crm-nav" onClick={() => window.location.href = "/"}><Settings size={18} /> Back to Store</button>
          <div className="crm-admin-user"><div>HA</div><span><b>HERBA Admin</b><small>Demo Account</small></span></div>
        </div>
      </aside>

      <main className="crm-main">
        <header className="crm-topbar">
          <button className="crm-mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
          <div className="crm-breadcrumb">HERBA <span>/</span> {page}</div>
          <div className="crm-top-actions"><span className="crm-demo-label">DEMO MODE</span><button title="Notifications"><Bell size={19} /></button></div>
        </header>

        <div className="crm-content">
          <div className="crm-page-title">
            <div><span className="crm-overline">HERBA MANAGEMENT</span><h1>{page}</h1><p>{descriptions[page]}</p></div>
            <span className="crm-date">14 December 2026</span>
          </div>

          {page === "Overview" && renderOverview()}
          {page === "Customers" && renderCustomers()}
          {page === "Orders" && renderOrders()}
          {page === "Products" && renderProducts()}
          {page === "Analytics" && renderAnalytics()}

          <footer className="crm-footer">© 2026 HERBA Admin Studio · Demo data only</footer>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
