import React from 'react';
import { CartItem } from '../context/CartContext';
import './ProductCard.css';

interface ProductCardProps {
    product: CartItem;
    onAddToCart: (product: CartItem) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    const handleAddToCart = () => {
        onAddToCart({ ...product, quantity: 1 });
    };

    return (
        <article className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <span className="product-category">{product.category}</span>
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button className="product-add-btn" onClick={handleAddToCart}>
                    Add to Cart
                </button>
            </div>
        </article>
    );
};

export default ProductCard;
