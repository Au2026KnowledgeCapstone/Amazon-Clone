import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../actions/CartAction';
import CheckoutSteps from '../components/CheckoutSteps'
import "../styles/ShippingAddress.css"

const ShippingAddress = (props) => {

    const userSignin = useSelector( (state) => state.userSignin);
    const {userInfo} = userSignin;
    const cart = useSelector( (state) => state.cart);
    const {shippingAddress} = cart;

    if(!userInfo) {
        props.history.push('/signin');
    }

    const [fullName, setFullName] = useState(shippingAddress.fullName);
    const [address, setAddress] = useState(shippingAddress.address);
    const [city, setCity] = useState(shippingAddress.city);
    const [postalcode, setPostalCode] = useState(shippingAddress.postalcode);
    const [country, setCountry] = useState(shippingAddress.country);


    const dispatch = useDispatch();

    const submitHandler = (e) =>{
        e.preventDefault();

        dispatch(saveShippingAddress({
            fullName,
            address,
            city,
            postalcode,
            country
        }));

        props.history.push('/payment');
    }

    return (
        <div>
            <CheckoutSteps step1 step2></CheckoutSteps>

            <div className="shipping-form-container" data-testid="shipping-page">
                <form className="form" name="shipping" aria-label="Shipping address" onSubmit={submitHandler} data-testid="shipping-form">
                    <div>
                        <h1>Shipping Address</h1>
                    </div>

                    <div className="form-ip-sec">
                        <label htmlFor="fullName">Full name:</label>
                        <input type="text" id="fullName" placeholder="Enter full name"
                        name="fullName"
                        data-testid="shipping-fullname-input"
                        value={fullName} onChange={(e) => setFullName(e.target.value)}
                        required>
                        </input>
                    </div>

                    <div className="form-ip-sec">
                        <label htmlFor="address">Address:</label>
                        <input type="text" id="address" placeholder="Enter address"
                        name="address"
                        data-testid="shipping-address-input"
                        value={address} onChange={(e) => setAddress(e.target.value)}
                        required>
                        </input>
                    </div>

                    <div className="form-ip-sec">
                        <label htmlFor="city">City:</label>
                        <input type="text" id="city" placeholder="Enter city"
                        name="city"
                        data-testid="shipping-city-input"
                        value={city} onChange={(e) => setCity(e.target.value)}
                        required>
                        </input>
                    </div>

                    <div className="form-ip-sec">
                        <label htmlFor="postalcode">Postal Code:</label>
                        <input type="text" id="postalcode" placeholder="Enter postalcode"
                        name="postalcode"
                        data-testid="shipping-postalcode-input"
                        value={postalcode} onChange={(e) => setPostalCode(e.target.value)}
                        required>
                        </input>
                    </div>

                    <div className="form-ip-sec">
                        <label htmlFor="country">Country:</label>
                        <input type="text" id="country" placeholder="Enter country"
                        name="country"
                        data-testid="shipping-country-input"
                        value={country} onChange={(e) => setCountry(e.target.value)}
                        required>
                        </input>
                    </div>

                    <div>
                        <label/>
                        <button type="submit" className="continue-btn" data-testid="shipping-continue-button">
                            Continue
                        </button>
                    </div>
                </form>
            </div>

        </div>
    )
}

export default ShippingAddress
