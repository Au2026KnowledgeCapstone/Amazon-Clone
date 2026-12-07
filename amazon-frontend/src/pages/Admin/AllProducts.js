import React, {useEffect} from 'react'
import { useSelector, useDispatch} from 'react-redux';
import { listProducts } from '../../actions/ProdcutActions';
import ProductList from '../../components/ProductList'
import "../../styles/AllProducts.css"

const AllProducts = () => {

    const userSignin = useSelector(state => state.userSignin);
    const {userInfo} = userSignin;

    return (
        <div className="admin-orders-page-container" data-testid="admin-products-page">
            <div className="header-sec">
                <h2 data-testid="admin-greeting">Hello {userInfo.name}!</h2>
            </div>
            
            <ProductList/>
        </div>
    )
}

export default AllProducts
