import { useState, useEffect } from 'react';
import './Admin.css';

function Admin({ onBack}) {
  const [products, setProducts] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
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
    const response = await fetch('http://localhost:8080/api/products', {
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
      const response = await fetch('http://localhost:8080/api/products', {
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

  return (
    <div className="admin-dashboard">
      <h1>ELORIA</h1>
      <h2>ADMIN DASHBOARD</h2>
      <button onClick={onBack}>
  BACK TO WEBSITE
</button>
      <p>Product Management</p>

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
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;