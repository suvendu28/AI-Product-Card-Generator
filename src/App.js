import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm/ProductForm';
import ProductCard from './components/ProductCard/ProductCard';
import { generateProductDetails } from './services/api';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [productData, setProductData] = useState(null);
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
    if (!apiKey) {
      setApiStatus('missing');
    } else if (apiKey.startsWith('AIza')) {
      setApiStatus('valid');
    } else {
      setApiStatus('invalid');
    }
  }, []);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Generating with Gemini for:', formData);
      
      const aiContent = await generateProductDetails(
        formData.productName,
        formData.category
      );
      
      setProductData({
        ...aiContent,
        productName: formData.productName,
        category: formData.category
      });
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Product Card Generator</h1>
        
        {apiStatus === 'missing' && (
          <div className="status warning">
             Gemini API Key not found. Add REACT_APP_GEMINI_API_KEY to .env file
          </div>
        )}
        {apiStatus === 'invalid' && (
          <div className="status error">
             Invalid API Key format. Key should start with 'AIza'
          </div>
        )}
        {apiStatus === 'valid' && (
          <div className="status success">
             Gemini API Key configured. 60 requests/minute free!
          </div>
        )}
      </header>
      
      <main className="main-content">
        <ProductForm onSubmit={handleGenerate} loading={loading} />
        
        {error && (
          <div className="error-message">
            <h3>Error</h3>
            <p>{error}</p>
            <button onClick={() => setError(null)} className="dismiss-btn">
              Dismiss
            </button>
          </div>
        )}
        
        {loading && (
          <div className="loading-container">
            <div className="loader"></div>
            <p className="loading-text">Calling Google Gemini API...</p>
            <p className="loading-subtext">This may take a few seconds</p>
          </div>
        )}
        
        {productData && !loading && (
          <div className="result-section">
            <h2>AI Generated Product Card</h2>
            <br />
            <ProductCard product={productData} />
            <button 
              className="new-btn"
              onClick={() => {
                setProductData(null);
                setError(null);
              }}
            >
              Generate New Card
            </button>
          </div>
        )}
      </main>
      
      <footer className="app-footer">
        <p>© 2026 AI via Google Gemini API</p>
      </footer>
    </div>
  );
}

export default App;