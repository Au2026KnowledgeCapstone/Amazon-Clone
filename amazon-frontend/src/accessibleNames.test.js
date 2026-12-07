// Guards the instrumentation that automated testers depend on: every visible
// control must expose an accessible name. An unnamed control shows up in a test
// report as "visible control has no accessible name and could not be tested",
// which is what this suite exists to prevent regressing.

import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Provider } from 'react-redux'
import { MemoryRouter, Route } from 'react-router-dom'
import { createStore } from 'redux'

import Header from './components/Header'
import SearchResults from './pages/SearchResults'
import Cart from './pages/Cart'
// db.js is the export the app actually serves: it is the seed list with _id
// assigned, which is what the Product keys and data-product-id hooks use.
import { products } from './mock/db'

// These suites assert markup, not data fetching. The thunks are stubbed so the
// store below can stay a plain identity reducer seeded with the state we want.
jest.mock('./actions/ProdcutActions', () => ({
    listProducts: () => ({ type: 'TEST_NOOP' }),
    detailsProduct: () => ({ type: 'TEST_NOOP' }),
}))
jest.mock('./actions/CartAction', () => ({
    addToCart: () => ({ type: 'TEST_NOOP' }),
    removeFromCart: () => ({ type: 'TEST_NOOP' }),
    saveShippingAddress: () => ({ type: 'TEST_NOOP' }),
    savePaymentMethod: () => ({ type: 'TEST_NOOP' }),
}))

const baseState = {
    cart: { cartItems: [], shippingAddress: {}, paymentMethod: 'PayPal' },
    userSignin: { userInfo: null },
    productList: { loading: false, products },
}

const renderWithStore = (ui, { state = {}, route = '/' } = {}) => {
    const store = createStore((s) => s, { ...baseState, ...state })
    return render(
        <Provider store={store}>
            <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
        </Provider>
    )
}

// Mirrors how an a11y-tree-driven tester decides a control is testable.
const unnamedControls = (container) =>
    [...container.querySelectorAll('button, a, input, select, textarea')].filter((el) => {
        if (el.getAttribute('aria-hidden') === 'true' || el.type === 'hidden') return false
        const label = el.getAttribute('aria-label')
            || el.getAttribute('title')
            || el.textContent.trim()
            || (el.labels && el.labels.length && el.labels[0].textContent.trim())
            || el.getAttribute('alt')
        return !label
    })

describe('Header', () => {
    it('exposes the search box and submit control by name', () => {
        renderWithStore(<Header />)

        expect(screen.getByRole('searchbox', { name: /search products by name/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
        // A real form means Enter submits, not just a click on the icon.
        expect(screen.getByTestId('search-form').tagName).toBe('FORM')
        expect(screen.getByTestId('search-submit').getAttribute('type')).toBe('submit')
    })

    it('names the icon-only cart and sign-in links', () => {
        renderWithStore(<Header />)

        expect(screen.getByRole('link', { name: /cart, 0 items/i })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument()
    })

    it('leaves no unnamed controls', () => {
        const { container } = renderWithStore(<Header />)
        expect(unnamedControls(container).map((el) => el.outerHTML)).toEqual([])
    })
})

describe('SearchResults', () => {
    it('reports a verifiable result count for a case-insensitive substring match', () => {
        renderWithStore(<Route path="/searchresults/:query?" component={SearchResults} />, {
            route: '/searchresults/LAPtop',
        })

        const count = screen.getByTestId('search-results-count')
        // "HP Laptop" and "Lenovo Laptop" in the seed data.
        expect(count).toHaveAttribute('data-result-count', '2')
        expect(screen.getAllByTestId('product-card')).toHaveLength(2)
    })

    it('renders a real page for an empty query instead of an unmatched route', () => {
        renderWithStore(<Route path="/searchresults/:query?" component={SearchResults} />, {
            route: '/searchresults/',
        })

        expect(screen.getByTestId('search-page')).toBeInTheDocument()
        expect(screen.getByTestId('search-results-count'))
            .toHaveAttribute('data-result-count', String(products.length))
    })

    it('leaves no unnamed controls', () => {
        const { container } = renderWithStore(
            <Route path="/searchresults/:query?" component={SearchResults} />,
            { route: '/searchresults/laptop' }
        )
        expect(unnamedControls(container).map((el) => el.outerHTML)).toEqual([])
    })
})

describe('Cart', () => {
    const item = {
        product: 'p1',
        name: 'HP Laptop',
        image: '/hp.jpg',
        price: 500,
        qty: 1,
        stock: 5,
    }

    it('names the icon-only remove button and the quantity select', () => {
        renderWithStore(<Route path="/cart/:id?" component={Cart} />, {
            state: { cart: { cartItems: [item], shippingAddress: {}, paymentMethod: 'PayPal' } },
            route: '/cart',
        })

        expect(screen.getByRole('button', { name: /remove hp laptop from cart/i })).toBeInTheDocument()
        expect(screen.getByRole('combobox', { name: /quantity for hp laptop/i })).toBeInTheDocument()
    })

    it('leaves no unnamed controls', () => {
        const { container } = renderWithStore(<Route path="/cart/:id?" component={Cart} />, {
            state: { cart: { cartItems: [item], shippingAddress: {}, paymentMethod: 'PayPal' } },
            route: '/cart',
        })
        expect(unnamedControls(container).map((el) => el.outerHTML)).toEqual([])
    })
})
