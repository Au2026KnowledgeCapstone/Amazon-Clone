import React from 'react'
import Rating from './Rating'
import "../styles/Product.css"
import { Link } from 'react-router-dom'


const Product = ({product}) => {

    return (
        <Link to={`/products/product/${product._id}`}
        aria-label={`${product.name}, $${product.price}`}
        data-testid="product-card-link">
        <div className="product-card"
        data-testid="product-card"
        data-product-id={product._id}
        data-product-name={product.name}
        data-product-price={product.price}>
            <div className="product-image">
                <img src={product.image} alt={product.name}/>
            </div>
            <h2 data-testid="product-name">{product.name}</h2>
            <Rating rating={product.rating} numRev={product.numRev}/>
            <p data-testid="product-price">${product.price}</p>
        </div>
        </Link>
    )
}

export default Product
