import React, { useState } from 'react'
import {Link, useHistory} from 'react-router-dom';
import '../styles/Header.css'
import { useSelector, useDispatch } from 'react-redux';
import { signout } from '../actions/UserAction';

import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';

import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import SearchIcon from '@material-ui/icons/Search';

const categories = [
    { slug: 'mobile', label: 'Mobile' },
    { slug: 'laptop', label: 'Laptop' },
    { slug: 'monitor', label: 'Monitor' },
    { slug: 'accessories', label: 'Computer Accessories' },
    { slug: 'earphones', label: 'Earphones' },
];

const Header = (props) => {

    const dispatch = useDispatch();
    const history = useHistory();

    const [dropdown, setDropDown] = useState(false);
    const [secondDropdown, setSecondDropdown] = useState(false);


    const showDropDown = () =>{
        if(dropdown) setDropDown(false);
        else setDropDown(true);
    }

    const showSecondDropDown = () =>{
        if(secondDropdown) setSecondDropdown(false);
        else setSecondDropdown(true);
    }


    const cart = useSelector((state) => state.cart);
    const {cartItems} = cart;


    const userSignin = useSelector((state) => state.userSignin);
    const { userInfo } = userSignin;

    const signOutHandler = () =>{
        dispatch(signout());
    }

    const [query, setQuery] = useState('');

    const searchHandler = (e) =>{
        e.preventDefault();
        history.push(`/searchresults/${encodeURIComponent(query.trim())}`);
    }

    return (
        <header data-testid="site-header">
            <div className="container">
                <div className="inner-content">
                    <div className="brand">
                        <Link to="/" aria-label="Amazon Clone home" data-testid="brand-home-link">
                            Amazon Clone
                        </Link>
                    </div>

                    <form className="search-bar"
                    role="search"
                    aria-label="Product search"
                    onSubmit={searchHandler}
                    data-testid="search-form">
                        <label className="visually-hidden" htmlFor="search-input">
                            Search products by name
                        </label>
                        <input className="search-input"
                        id="search-input"
                        name="query"
                        type="search"
                        onChange={(e)=> setQuery(e.target.value)}
                        placeholder="Search products"
                        value={query}
                        data-testid="search-input">
                        </input>

                        <button type="submit"
                        className="search-btn"
                        aria-label="Search"
                        title="Search"
                        data-testid="search-submit">
                            <SearchIcon aria-hidden="true"/>
                        </button>

                    </form>

                    <nav aria-label="Account and cart">
                        <ul className="nav-links">
                            <li>
                                <Link to="/cart"
                                aria-label={`Cart, ${cartItems.length} ${cartItems.length === 1 ? 'item' : 'items'}`}
                                data-testid="nav-cart-link">
                                    <ShoppingCartIcon aria-hidden="true"/>
                                    {
                                        cartItems.length > 0 &&
                                        (<p className="badge" aria-hidden="true" data-testid="cart-item-count">
                                            {cartItems.length}
                                        </p>)
                                    }
                                </Link>
                            </li>
                            <li>
                                {
                                    userInfo ? (
                                        <div className="header-dropdown">

                                            <button type="button"
                                            className="dropdown-toggle"
                                            onClick={showDropDown}
                                            aria-expanded={dropdown}
                                            aria-haspopup="true"
                                            aria-label={`Account menu for ${userInfo.name}`}
                                            data-testid="account-menu-toggle">
                                                <span data-testid="header-user-name">{userInfo.name}</span>
                                                <ArrowDropDownIcon aria-hidden="true"/>
                                            </button>

                                            <ul className={ dropdown? 'dropdown-content show' : 'dropdown-content'}
                                            aria-label="Account menu"
                                            data-testid="account-menu">
                                                <li>
                                                   <Link to="/profile" data-testid="nav-account-link">Account</Link>
                                                </li>
                                                <li>
                                                   <Link to="/orderhistory" data-testid="nav-order-history-link">Order History</Link>
                                                </li>
                                                <li>
                                                   <Link to="/" onClick={signOutHandler} data-testid="nav-signout-link">Sign out</Link>
                                                </li>
                                            </ul>
                                        </div>

                                    ) :
                                    (
                                        <Link to="/signin"
                                        aria-label="Sign in"
                                        title="Sign in"
                                        data-testid="nav-signin-link">
                                            <AccountCircleIcon aria-hidden="true"/>
                                        </Link>
                                    )
                                }

                            </li>

                            {userInfo && userInfo.isAdmin && (
                                <li>
                                    <div className="header-dropdown">
                                        <button type="button"
                                        className="dropdown-toggle"
                                        onClick={showSecondDropDown}
                                        aria-expanded={secondDropdown}
                                        aria-haspopup="true"
                                        aria-label="Admin menu"
                                        data-testid="admin-menu-toggle">
                                            <span>Admin</span>
                                            <ArrowDropDownIcon aria-hidden="true"/>
                                        </button>

                                        <ul className={ secondDropdown? 'dropdown-content show' : 'dropdown-content'}
                                        aria-label="Admin menu"
                                        data-testid="admin-menu">

                                            <li>
                                               <Link to="/productlist" data-testid="nav-admin-products-link">Products</Link>
                                            </li>

                                        </ul>
                                    </div>
                                </li>
                            )}


                        </ul>
                    </nav>
                </div>

                <nav className="category-container" aria-label="Product categories">
                    <ul>
                        {categories.map((category)=>(
                            <li key={category.slug}>
                                <Link to={`/category/${category.slug}`}
                                data-testid={`nav-category-${category.slug}`}>
                                    {category.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
