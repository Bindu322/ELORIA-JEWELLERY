import { useState, useEffect } from 'react';
import './Admin.css';

function Admin({ onBack }) {
  const [customersCount, setCustomersCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const API = 'https://eloria-jewellery.onrender.com/api/products';

  const fetchProducts = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  const fetchCustomerCount = async () => {
  try {
    const response = await fetch(
      'https://eloria-jewellery.onrender.com/api/customers/count'
    );

    if (!response.ok) {
      throw new Error('Failed to fetch customer count');
    }

    const count = await response.json();
    setCustomersCount(count);
  } catch (error) {
    console.error('Customer count error:', error);
  }
};

 useEffect(() => {
  fetchProducts();
  fetchCustomerCount();
}, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const newProduct = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: Number(formData.get('price')),
      category: formData.get('category'),
      imageUrl: formData.get('imageUrl')
    };

    setIsSubmitting(true);

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      if (!response.ok) throw new Error('Could not add product');

      const savedProduct = await response.json();

      setProducts(previous => [...previous, savedProduct]);
      form.reset();
      alert('Product added successfully!');
    } catch (error) {
      alert('Error adding product!');
      console.error('Product error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Delete failed');

      setProducts(previous =>
        previous.filter(product => product.id !== id)
      );

      alert('Product deleted successfully!');
    } catch (error) {
      alert('Error deleting product!');
      console.error(error);
    }
  };

  const handleEditProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const updatedProduct = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: Number(formData.get('price')),
      category: formData.get('category'),
      imageUrl: formData.get('imageUrl')
    };

    try {
      const response = await fetch(
        `${API}/${editingProduct.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedProduct)
        }
      );

      if (!response.ok) throw new Error('Update failed');

      const savedProduct = await response.json();

      setProducts(previous =>
        previous.map(product =>
          product.id === savedProduct.id ? savedProduct : product
        )
      );

      setEditingProduct(null);
      alert('Product updated successfully!');
    } catch (error) {
      alert('Error updating product!');
      console.error(error);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>ELORIA</h1>
      <h2>ADMIN DASHBOARD</h2>

      <button onClick={onBack}>BACK TO WEBSITE</button>
      <div className="admin-sidebar">
  <button onClick={() => setActiveTab('overview')}>
    OVERVIEW
  </button>

  <button onClick={() => setActiveTab('products')}>
    PRODUCTS
  </button>

  <button onClick={() => setActiveTab('orders')}>
    ORDERS
  </button>

  <button onClick={() => setActiveTab('customers')}>
    CUSTOMERS
  </button>

  <button onClick={() => setActiveTab('reports')}>
    REPORTS
  </button>
</div>


{activeTab === 'overview' && (
  <div className="admin-overview">
    <h2>Dashboard Overview</h2>
    <p>Welcome to ELORIA Administration</p>

    <div className="admin-stats">
      <div className="stat-card">
        <h3>Total Products</h3>
        <h1>{products.length}</h1>
        <p>Products in inventory</p>
      </div>

      <div className="stat-card">
        <h3>Gold Collection</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'gold').length}</h1>
        <p>Gold jewellery items</p>
      </div>

      <div className="stat-card">
        <h3>Silver Collection</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'silver').length}</h1>
        <p>Silver jewellery items</p>
      </div>

      <div className="stat-card">
        <h3>Diamond Collection</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'diamond').length}</h1>
        <p>Diamond jewellery items</p>
      </div>

      <div className="stat-card">
        <h3>Total Customers</h3>
        <h1>{customersCount}</h1>
        <p>Registered customers</p>
      </div>
    </div>

    <div className="dashboard-panel">
      <h2>Inventory Summary</h2>
      <p>Total products currently stored in the ELORIA catalogue.</p>
      <h1>{products.length} Products</h1>
    </div>

    <div className="dashboard-panel">
      <h2>Product Category Analytics</h2>
      <p>Live distribution of jewellery products by category.</p>

      {['Gold', 'Silver', 'Diamond'].map(category => {
        const count = products.filter(
          p => p.category?.toLowerCase() === category.toLowerCase()
        ).length;

        const percentage = products.length
          ? (count / products.length) * 100
          : 0;

        return (
          <div className="analytics-row" key={category}>
            <div className="analytics-info">
              <span>{category}</span>
              <span>{count} Products ({percentage.toFixed(0)}%)</span>
            </div>

            <div className="analytics-track">
              <div
                className="analytics-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)}
{activeTab === 'orders' && (
  <div className="admin-overview">
    <h2>Orders Management</h2>
    <p>Manage and track customer orders</p>

    <div className="dashboard-panel">
      <h2>All Orders</h2>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Order Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="5">No orders available yet</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
)}

{activeTab === 'customers' && (
  <div className="admin-overview">
    <h2>Customers Management</h2>
    <p>Manage ELORIA customers</p>

    <div className="dashboard-panel">
      <h2>Customer Directory</h2>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="4">No customers available yet</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
)}

{activeTab === 'reports' && (
  <div className="admin-overview">
    <h2>Business Reports</h2>
    <p>ELORIA business performance and inventory reports</p>

    <div className="admin-stats">
      <div className="stat-card">
        <h3>Total Products</h3>
        <h1>{products.length}</h1>
        <p>Current inventory</p>
      </div>

      <div className="stat-card">
        <h3>Gold Products</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'gold').length}</h1>
        <p>Gold collection</p>
      </div>

      <div className="stat-card">
        <h3>Silver Products</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'silver').length}</h1>
        <p>Silver collection</p>
      </div>

      <div className="stat-card">
        <h3>Diamond Products</h3>
        <h1>{products.filter(p => p.category?.toLowerCase() === 'diamond').length}</h1>
        <p>Diamond collection</p>
      </div>
    </div>

    <div className="dashboard-panel">
      <h2>Sales Report</h2>
      <p>Sales analytics will be available after connecting the orders database.</p>
    </div>
  </div>
)}

      {activeTab === 'products' && (
  <>
    <p>Product Management</p>

      {editingProduct && (
        <div className="admin-form">
          <h2>EDIT PRODUCT</h2>

          <form onSubmit={handleEditProduct}>
            <input name="name" defaultValue={editingProduct.name}
              placeholder="Product Name" required />

            <textarea name="description"
              defaultValue={editingProduct.description}
              placeholder="Product Description" required />

            <input name="price" type="number"
              defaultValue={editingProduct.price}
              min="1" required />

            <select name="category"
              defaultValue={editingProduct.category} required>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
              <option value="Diamond">Diamond</option>
            </select>

            <input name="imageUrl" type="url"
              defaultValue={editingProduct.imageUrl}
              placeholder="Product Image URL" required />

            <button type="submit">SAVE CHANGES</button>

            <button type="button"
              onClick={() => setEditingProduct(null)}>
              CANCEL
            </button>
          </form>
        </div>
      )}

      <div className="admin-form">
        <h2>ADD NEW PRODUCT</h2>

        <form onSubmit={handleAddProduct}>
          <input name="name" placeholder="Product Name" required />

          <textarea name="description"
            placeholder="Product Description" required />

          <input name="price" type="number"
            placeholder="Price" min="1" required />

          <select name="category" required>
            <option value="">Select Category</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Diamond">Diamond</option>
          </select>

          <input name="imageUrl" type="url"
            placeholder="Product Image URL" required />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'ADDING PRODUCT...' : 'ADD PRODUCT'}
          </button>
        </form>
      </div>

      <div className="admin-products">
        <h2>ALL PRODUCTS ({products.length})</h2>

        {products.map(product => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <p>{product.category}</p>

            <button onClick={() => setEditingProduct(product)}>
              EDIT PRODUCT
            </button>

            <button onClick={() => handleDeleteProduct(product.id)}>
              DELETE PRODUCT
            </button>
          </div>
        ))}
      </div>
  </>
  )}
    </div>
  );
}

export default Admin;