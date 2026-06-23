// =============================================================
// ProductsPage.jsx — displays all active products from the API
// useEffect runs the fetch once when the page loads
// useState stores the result so React can re-render the list
// =============================================================

import { useState, useEffect } from 'react';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error)   return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Kiwi-Logistic — Products</h1>
      <p>{products.length} active product(s) in warehouse</p>

      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead style={{ backgroundColor: '#f0f0f0' }}>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Type</th>
            <th>Size</th>
            <th>Weight (kg)</th>
            <th>Storage Rate ($/day)</th>
            <th>Branch</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.product_id}>
              <td>{p.product_id}</td>
              <td>{p.product_name}</td>
              <td>{p.product_type}</td>
              <td>{p.product_size}</td>
              <td>{p.product_weight}</td>
              <td>${p.storage_rate}</td>
              <td>{p.branch_name}</td>
              <td>{p.product_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsPage;
