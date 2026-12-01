import { useState, useEffect } from 'react';
import './Admin.css';

function Admin({ onBack}) {
  const [products, setProducts] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetch('https://eloria-jewellery.onrender.com/api/products')
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Error:', error));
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
    const response = await fetch('https://eloria-jewellery.onrender.com/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newProduct)
    });

    if (!response.ok) {
      throw new Error('Could not add product');
    }

    const savedProduct = await response.json();

    setProducts(previous => [...previous, savedProduct]);

    form.reset();
    alert('Product added successfully!');

  } catch (error) {
    alert('Error adding product!');
    console.error('Product error:', error);
  } finally {
    setIsSubmitting(false);
};

    try {
      const response = await fetch('https://eloria-jewellery.onrender.com/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
      });

      if (!response.ok) {
        throw new Error('Could not add product');
      }

      const savedProduct = await response.json();

      setProducts(previous => [...previous, savedProduct]);

      alert('Product added successfully!');
      e.currentTarget.reset();

    } catch (error) {
      alert('Error adding product!');
      console.error(error);
    }
  };
  const handleDeleteProduct = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this product?'
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `https://eloria-jewellery.onrender.com/api/products/${id}`,
      {
        method: 'DELETE'
      }
    );

    if (!response.ok) {
      throw new Error('Delete failed');
    }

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
      `https://eloria-jewellery.onrender.com/api/products/${editingProduct.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedProduct)
      }
    );

    if (!response.ok) {
      throw new Error('Update failed');
    }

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
      <button onClick={onBack}>
  BACK TO WEBSITE
</button>
      <p>Product Management</p>
      {editingProduct && (
  <div className="admin-form">
    <h2>EDIT PRODUCT</h2>

    <form onSubmit={handleEditProduct}>
      <input
        name="name"
        defaultValue={editingProduct.name}
        placeholder="Product Name"
        required
      />

      <textarea
        name="description"
        defaultValue={editingProduct.description}
        placeholder="Product Description"
        required
      />

      <input
        name="price"
        type="number"
        defaultValue={editingProduct.price}
        placeholder="Price"
        min="1"
        required
      />

      <select
        name="category"
        defaultValue={editingProduct.category}
        required
      >
        <option value="Gold">Gold</option>
        <option value="Silver">Silver</option>
        <option value="Diamond">Diamond</option>
      </select>

      <input
        name="imageUrl"
        type="url"
        defaultValue={editingProduct.imageUrl}
        placeholder="Product Image URL"
        required
      />

      <button type="submit">SAVE CHANGES</button>

      <button
        type="button"
        onClick={() => setEditingProduct(null)}
      >
        CANCEL
      </button>
    </form>
  </div>
)}

      <div className="admin-form">
        <h2>ADD NEW PRODUCT</h2>

        <form onSubmit={handleAddProduct}>
          <input name="name" placeholder="Product Name" required />

          <textarea
            name="description"
            placeholder="Product Description"
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            min="1"
            required
          />

          <select name="category" required>
            <option value="">Select Category</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Diamond">Diamond</option>
          </select>

          <input
            name="imageUrl"
            type="url"
            placeholder="Product Image URL"
            required
          />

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
    </div>
  );
}

export default Admin;