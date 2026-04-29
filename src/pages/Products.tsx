import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import './Products.css';

const Products: React.FC = () => {
    const { addToCart } = useCart();
    const [notification, setNotification] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
    const filteredProducts = selectedCategory === 'All' 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.category === selectedCategory);

    const handleAddToCart = (product: typeof PRODUCTS[0]) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1,
        });
        setNotification(`✓ ${product.name} added to cart!`);
        setTimeout(() => setNotification(''), 2000);
    };

    return (
        <section className="products-page">
            <div className="products-header">
                <div>
                    <p className="products-kicker">Premium Collection</p>
                    <h2 className="products-title">Latest Tech Devices</h2>
                </div>
            </div>

            {notification && (
                <div className="notification">
                    {notification}
                </div>
            )}

            <div className="products-filters">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="products-grid">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image">
                            <div className="product-emoji">{product.image}</div>
                        </div>
                        <div className="product-content">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-desc">{product.description}</p>
                            
                            <div className="product-rating">
                                <span className="stars">⭐ {product.rating}</span>
                                <span className="reviews">({product.reviews} reviews)</span>
                            </div>

                            <div className="product-footer">
                                <div className="product-price">
                                    ${product.price}
                                </div>
                                <button 
                                    className="add-btn"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Products;
