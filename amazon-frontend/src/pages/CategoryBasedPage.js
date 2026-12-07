import React, {useEffect, useState} from 'react'
import "../styles/SearchResults.css"
import { useSelector , useDispatch} from 'react-redux'
import Product from '../components/Product'
import LoadingBox from "../components/LoadingBox"
import MessageBox from "../components/MessageBox"
import { listProducts } from '../actions/ProdcutActions'
import PriceCheckBox from '../components/PriceCheckBox'
import {prices} from "../data/priceRanges";


const CategoryBasedPage = (props) => {

    const [range, setRange] = useState([0,50000]);

    const category = props.match.params.cat;

    const dispatch = useDispatch();

    const productList = useSelector( state => state.productList);
    const {loading,error,products} = productList;


    useEffect(() => {
        dispatch(listProducts());
    }, [dispatch])



    const handleFilters = (filters) => {

        const data = prices;
        let array = [];

        for (let key in data) {
            if (data[key].id === parseInt(filters, 10)) {
                array = data[key].array;
            }
        }
        setRange(array);
    }


    const matches = (products || []).filter(product =>
        product.category.toLowerCase().includes(category.toLowerCase())
        && product.price <= range[1]
        && product.price >= range[0]
    );



    return (
        <div className="search-page-container" data-testid="category-page" data-category={category}>

            <div className="filter-options-container" data-testid="category-filters">
                <button className="clear-filter-btn"
                type="button"
                onClick={() => setRange([0,50000])}
                data-testid="clear-filters-button">
                    Clear filters
                </button>
                <h3 id="price-filter-heading">
                    Filter Price:
                </h3>

                <PriceCheckBox
                list={prices}
                labelledBy="price-filter-heading"
                handleFilters = {filters => handleFilters(filters)}
                />

            </div>

            <div className="search-page-product-container">
                {loading ? <LoadingBox />
                :
                error ? <MessageBox variant="danger">{error}</MessageBox>
                :
                (
                    <>
                    <h2 className="sec-title" data-testid="category-heading">Products under <span>{category}</span> category</h2>
                    <p className="results-count"
                    role="status"
                    data-testid="category-results-count"
                    data-result-count={matches.length}>
                        {matches.length} {matches.length === 1 ? 'product' : 'products'} found
                    </p>
                    {matches.length === 0 ? (
                        <MessageBox variant="info" testId="category-no-results">
                            No products in the "{category}" category match this price filter.
                        </MessageBox>
                    ) : (
                        <div className="search-product-container"
                        aria-label={`Products in ${category}`}
                        data-testid="category-results-list">

                            {matches.map(filteredProduct => (
                                <Product key={filteredProduct._id} product={filteredProduct} />
                            ))}
                        </div>
                    )}
                    </>
                )
                }

            </div>
        </div>
    )
}

export default CategoryBasedPage
