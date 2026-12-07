import React, {useEffect, useState} from 'react'
import "../styles/SearchResults.css"
import { useSelector , useDispatch} from 'react-redux'
import Product from '../components/Product'
import LoadingBox from "../components/LoadingBox"
import MessageBox from "../components/MessageBox"
import { listProducts } from '../actions/ProdcutActions'
import PriceCheckBox from '../components/PriceCheckBox'
import {prices} from "../data/priceRanges";


const SearchResults = (props) => {

    const [range, setRange] = useState([0,50000]);

    // The route param is optional, so an empty search still renders a page.
    const query = decodeURIComponent(props.match.params.query || '');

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
        product.name.toLowerCase().includes(query.toLowerCase())
        && product.price <= range[1]
        && product.price >= range[0]
    );


    return (
        <div className="search-page-container" data-testid="search-page">



            <div className="filter-options-container" data-testid="search-filters">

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
                    <h2 className="sec-title" data-testid="search-results-heading">Search results for "{query}"</h2>
                    <p className="results-count"
                    role="status"
                    data-testid="search-results-count"
                    data-result-count={matches.length}
                    data-search-query={query}>
                        {matches.length} {matches.length === 1 ? 'product' : 'products'} found
                    </p>
                    {matches.length === 0 ? (
                        <MessageBox variant="info" testId="search-no-results">
                            No products match "{query}".
                        </MessageBox>
                    ) : (
                        <div className="search-product-container"
                        aria-label={`Search results for ${query}`}
                        data-testid="search-results-list">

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

export default SearchResults
