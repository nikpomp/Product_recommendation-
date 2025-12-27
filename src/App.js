import React, { useState } from 'react';
import './App.css';
import { getAIRecommendations } from './services/openaiService';

const products = [
  { id: 1, name: 'iPhone 15', price: 799, category: 'phone' },
  { id: 2, name: 'Samsung Galaxy S23', price: 699, category: 'phone' },
  { id: 3, name: 'Google Pixel 7', price: 499, category: 'phone' },
  { id: 4, name: 'OnePlus 11', price: 599, category: 'phone' },
  { id: 5, name: 'MacBook Pro', price: 1299, category: 'laptop' },
  { id: 6, name: 'Dell XPS 13', price: 999, category: 'laptop' },
  { id: 7, name: 'HP Spectre', price: 1199, category: 'laptop' },
  { id: 8, name: 'iPad Air', price: 599, category: 'tablet' },
  { id: 9, name: 'Samsung Galaxy Tab', price: 399, category: 'tablet' },
  { id: 10, name: 'AirPods Pro', price: 249, category: 'accessory' },
];

function App() {
  const [preference, setPreference] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getRecommendations = async () => {
    if (!preference.trim()) return;

    setLoading(true);
    setRecommendations([]);
    setError('');

    try {
      const ids = await getAIRecommendations(preference, products);
      const results = products.filter(p => ids.includes(p.id));
      
      if (results.length === 0) {
        setRecommendations(products.slice(0, 3));
      } else {
        setRecommendations(results);
      }
    } catch (err) {
      console.error(err);
      setError('Could not get recommendations. Check API key.');
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Product Recommendations</h1>
      
      <div className="input-section">
        <input
          type="text"
          placeholder="What are you looking for?"
          value={preference}
          onChange={(e) => setPreference(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && getRecommendations()}
        />
        <button onClick={getRecommendations} disabled={loading}>
          {loading ? 'Loading...' : 'Search'}
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="recommendations">
          <h2>Recommended Products</h2>
          <div className="product-list">
            {recommendations.map(product => (
              <div key={product.id} className="product-card">
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <p className="category">{product.category}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="all-products">
        <h2>All Products</h2>
        <div className="product-list">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <p className="category">{product.category}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

