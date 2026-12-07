import React,{useEffect} from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { addToCart,removeFromCart } from '../actions/CartAction';
import { Link } from 'react-router-dom';
import MessageBox from "../components/MessageBox";
import "../styles/Cart.css"
import CancelIcon from '@material-ui/icons/Cancel';

const Cart = (props) => {

    const productID = props.match.params.id;
    const qty = props.location.search ? 
        Number(props.location.search.split('=')[1])
        : 1;

    
    const cart = useSelector((state) => state.cart);
    const { cartItems, error } = cart;

    const dispatch = useDispatch();

    useEffect(() => {
        if(productID){
            dispatch(addToCart(productID,qty));
        }
    }, [dispatch, productID, qty])


    const removeProduct = (id) =>{
        dispatch(removeFromCart(id));
    }

    const checkOut =() =>{
        props.history.push('/shipping');
    }

    return (
        <div data-testid="cart-page">
            <Link to="/" className="back-res" data-testid="back-to-home-link">Back to home</Link>

            <div className="row-container">
                <div className="col-4">
                    <h1>Shopping Cart</h1>
                    {cartItems.length === 0 ? (
                        <MessageBox testId="cart-empty-message">
                            Cart is empty. <Link to="/" data-testid="go-shopping-link">Go Shopping</Link>
                        </MessageBox>
                    ) : (
                        <ul aria-label="Cart items" data-testid="cart-items" data-item-count={cartItems.length}>
                            {
                                cartItems.map((item)=>(
                                    <li key={item.product}
                                    data-testid="cart-item"
                                    data-product-id={item.product}
                                    data-product-name={item.name}>
                                        <div className="row1">
                                            <div className="small">
                                                <img src={item.image}
                                                alt={item.name}
                                                ></img>
                                            </div>

                                            <div className="min-30">
                                                <Link to={`/products/product/${item.product}`} data-testid="cart-item-link">{item.name}</Link>
                                            </div>
                                            <div className="qty-select">
                                                <label className="visually-hidden" htmlFor={`cart-qty-${item.product}`}>
                                                    Quantity for {item.name}
                                                </label>
                                                <select value={item.qty}
                                                id={`cart-qty-${item.product}`}
                                                name={`qty-${item.product}`}
                                                aria-label={`Quantity for ${item.name}`}
                                                data-testid="cart-item-qty"
                                                onChange={(e) =>
                                                dispatch(addToCart(item.product,Number(e.target.value)))
                                                }>
                                                {
                                                    [...Array(item.stock).keys()].map((x)=>(
                                                        <option key={x+1} value={x+1}>{x+1}</option>
                                                    ))
                                                }
                                                </select>
                                            </div>
                                            <p data-testid="cart-item-subtotal">${item.price * item.qty}</p>
                                            <div className="remove-btn">
                                                <button type="button"
                                                aria-label={`Remove ${item.name} from cart`}
                                                title={`Remove ${item.name} from cart`}
                                                data-testid="cart-item-remove"
                                                onClick={() => removeProduct(item.product)}>
                                                    <CancelIcon aria-hidden="true"/>
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    )}
                </div>

                <div className="col-5">
                    <div className="card card-body">
                        <ul>
                            <li>
                                <p data-testid="cart-subtotal-label">
                                    Subtotal ({cartItems.reduce((a, c) => {
                                        return a + c.qty;
                                    }, 0)} items) :
                                </p>
                                <p className="price" data-testid="cart-subtotal">$ {cartItems.reduce((a, c) => a + c.price * c.qty, 0)}</p>
                            </li>
                            <li>
                                <button type="button" onClick={checkOut}
                                className="checkout-btn"
                                disabled={cartItems.length === 0}
                                data-testid="proceed-to-checkout-button"
                                >
                                    Proceed to Checkout
                                </button>
                            </li>
                        </ul>

                    </div>
                </div>
            </div>

        </div>
        
    )
}

export default Cart
