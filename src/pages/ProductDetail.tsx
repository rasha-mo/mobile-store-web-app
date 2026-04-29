import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import './ProductDetail.css';

const ProductDetail: React.FC = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    // Demo product
    const product = PRODUCTS[0];

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1,
        });
        navigate('/cart');
    };

    return (
        <section className="product-detail">
            <button className="back-btn" onClick={() => navigate('/products')}>
                ← Back to Products
            </button>

            <div className="product-detail-container">
                <div className="product-detail-image">
                    <div className="product-emoji">{product.image}</div>
                </div>

                <div className="product-detail-content">
                    <h1 className="product-title">{product.name}</h1>
                    
                    <div className="product-rating">
                        <span className="stars">⭐ {product.rating}</span>
                        <span className="reviews">({product.reviews} reviews)</span>
                    </div>

                    <p className="product-description">{product.description}</p>

                    <div className="product-price-section">
                        <span className="price">${product.price}</span>
                        {product.inStock ? (
                            <span className="in-stock">In Stock</span>
                        ) : (
                            <span className="out-stock">Out of Stock</span>
                        )}
                    </div>

                    <button 
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                    >
                        Add to Cart
                    </button>

                    <div className="product-specs">
                        <h3>Specifications</h3>
                        <ul>
                            <li>Premium Quality</li>
                            <li>Free Shipping</li>
                            <li>1 Year Warranty</li>
                            <li>30 Days Return Policy</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetail;
