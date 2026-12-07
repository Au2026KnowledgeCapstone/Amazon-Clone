import React, {useEffect,useState} from 'react'
import { Link } from 'react-router-dom';
import {useSelector,useDispatch} from "react-redux"
import Rating from '../components/Rating';
import "../styles/ProductPage.css"
import LoadingBox from '../components/LoadingBox';
import MessageBox from '../components/MessageBox';
import { detailsProduct } from '../actions/ProdcutActions';

const ProductPage = (props) => {

    const dispatch = useDispatch();
    const productID = props.match.params.id;
    

    const productDetails = useSelector((state) => state.productDetails);
    const {loading,error,product} = productDetails;

    const [qty, setQty] = useState(1);


    useEffect(() => {
        dispatch(detailsProduct(productID));
    }, [dispatch,productID]);



    const addToCart = () =>{
        props.history.push(`/cart/${productID}?qty=${qty}`)
    }




    return (

        <div>
            {loading ? <LoadingBox />
            :
            error ? <MessageBox variant="danger">{error}</MessageBox>
            :
            (
                <div data-testid="product-page"
                data-product-id={product._id}
                data-product-name={product.name}
                data-product-price={product.price}>
                    <Link to="/" className="back-res" data-testid="back-to-results-link">Back to result</Link>
                        <div className="row">
                            <div className="col-1">
                            <img className= "large" src={product.image} alt={product.name}/>
                        </div>
                        <div className="col-2">
                            <ul>
                                <li className="pd-name" data-testid="product-page-name">{product.name}</li>
                                <li className="pd-rating">
                                    <Rating rating={product.rating}
                                    numRev={product.numRev} />
                                </li>
                                <li className="pd-price" data-testid="product-page-price">${product.price}</li>
                                <li className="pd-desc">
                                    Description :
                                    <p data-testid="product-page-description">{product.description}</p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-3">
                            <div className="card card-body">
                                <ul>
                                    <li>
                                        <p>Total amount</p>
                                        <div className="price" data-testid="product-page-total">${product.price*qty}</div>
                                    </li>
                                    <li>
                                        <p>Stock</p>
                                        { product.stock > 10
                                        ? (<span className="success" data-testid="product-page-stock">In stock</span>)
                                        : product.stock < 10 && product.stock > 0
                                        ? (<span className="m-success" data-testid="product-page-stock">Hurry! Few in stock</span>)
                                        : (<span className="error" data-testid="product-page-stock">Out of stock</span>)
                                        }
                                    </li>

                                    {
                                        (product.stock > 0) && (
                                            <>
                                            <li>
                                                <p>
                                                    <label htmlFor="product-qty">Qty</label>
                                                </p>
                                                <div className="qty-select">
                                                    <select value={qty}
                                                    id="product-qty"
                                                    name="qty"
                                                    aria-label="Quantity"
                                                    data-testid="product-qty-select"
                                                    onChange={(e) => setQty(e.target.value)}>
                                                        {
                                                            [...Array(product.stock).keys()].map((x)=>(
                                                                <option key={x+1} value={x+1}>{x+1}</option>
                                                            ))
                                                        }
                                                    </select>
                                                </div>
                                            </li>
                                            <li>
                                                <button className="add-to-cart"
                                                type="button"
                                                aria-label={`Add ${product.name} to cart`}
                                                data-testid="add-to-cart-button"
                                                onClick={addToCart}>
                                                    Add to cart
                                                </button>
                                            </li>
                                            </>

                                        )
                                    }
                                    
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )
            }

        </div>
        
    )

    
}

export default ProductPage
