import React, {useState, useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {Link} from 'react-router-dom'
import { signin } from '../actions/UserAction';
import LoadingBox from '../components/LoadingBox';
import MessageBox from '../components/MessageBox';
import "../styles/SignIn.css"

const SignIn = (props) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const redirect = props.location.search
        ? props.location.search.split('=')[1]
        : '/';

    const userSignin = useSelector((state) => state.userSignin);
    const { userInfo, loading, error } = userSignin;

    const dispatch = useDispatch();

    const signInHandler = (e) => {
        e.preventDefault();

        dispatch(signin(email,password));
    }

    useEffect(()=>{
        if(userInfo){
            props.history.push(redirect);
        }
    }, [props.history, redirect ,userInfo])
    



    return (
        <div className="signin-container" data-testid="signin-page">
            <form className="form" name="signin" aria-label="Sign in" onSubmit={signInHandler} data-testid="signin-form">
                <div>
                    <h1>Sign In</h1>
                </div>
                {loading && <LoadingBox></LoadingBox>}
                {error && <MessageBox variant="danger">{error}</MessageBox>}
                <div className="form-ip-sec">
                    <label htmlFor="email">E-mail:</label>
                    <input type="email" id="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter email"
                    required
                    data-testid="signin-email-input"
                    onChange={(e) => setEmail(e.target.value)}>
                    </input>
                </div>

                <div className="form-ip-sec">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password"
                    name="password"
                    autoComplete="current-password"
                    placeholder="Enter password"
                    required
                    data-testid="signin-password-input"
                    onChange={(e) => setPassword(e.target.value)}>
                    </input>
                </div>
                <div>
                    <label/>
                    <button className="submit-btn" type="submit" data-testid="signin-submit-button">
                        Sign In
                    </button>
                </div>
                <div className="new-user-register">
                    <label/>
                    <div>
                        New user?
                        <Link to={`/register?redirect=${redirect}`} data-testid="create-account-link">
                            Create Account
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default SignIn
