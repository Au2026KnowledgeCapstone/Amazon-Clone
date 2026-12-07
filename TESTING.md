# Test instrumentation

This app is driven by automated black-box testers that pick elements out of the
accessibility tree. A control with no accessible name is invisible to them and
gets reported as *"visible control has no accessible name and could not be
tested"*, which makes the whole run inconclusive.

Two rules keep that from happening:

1. **Every interactive element has an accessible name.** Text content counts.
   Icon-only buttons and links need `aria-label` (and `title` where a tooltip
   helps a human too), with the icon marked `aria-hidden="true"` so it does not
   fight the label.
2. **Every element a test needs to find or assert on has a `data-testid`.**
   Class names are for styling and change freely; test ids are a contract.

`amazon-frontend/src/accessibleNames.test.js` enforces rule 1 on the header,
search results, and cart, and asserts the search flow end to end. Run it with:

```
cd amazon-frontend
CI=true npx react-scripts test --watchAll=false --testPathPattern accessibleNames
```

## Verifying a data change

Testers need something observable to assert against. Lists therefore publish
their size in two places:

- a visible, `role="status"` count (`"2 products found"`)
- a `data-result-count` attribute on the same element

So a keyword-search assertion can read
`[data-testid="search-results-count"]` → `data-result-count`, rather than
counting cards and hoping the grid rendered.

## Test id reference

### Header (every page)

| Test id | Element |
| --- | --- |
| `site-header` | `<header>` |
| `brand-home-link` | "Amazon Clone" home link |
| `search-form` | the search `<form role="search">` |
| `search-input` | keyword input (`id="search-input"`, name `query`) |
| `search-submit` | search submit button, named "Search" |
| `nav-cart-link` | cart link, named "Cart, N items" |
| `cart-item-count` | cart badge (decorative; the count is in the link name) |
| `nav-signin-link` | sign-in link, named "Sign in" (signed out only) |
| `account-menu-toggle` | account dropdown button (`aria-expanded`) |
| `account-menu` | account dropdown list |
| `header-user-name` | signed-in user's name |
| `nav-account-link`, `nav-order-history-link`, `nav-signout-link` | account menu items |
| `admin-menu-toggle`, `admin-menu`, `nav-admin-products-link` | admin menu (admins only) |
| `nav-category-<slug>` | category links: `mobile`, `laptop`, `monitor`, `accessories`, `earphones` |

### Products

| Test id | Element |
| --- | --- |
| `product-card-link` | card link, named "`<name>`, $`<price>`" |
| `product-card` | card body, carries `data-product-id` / `-name` / `-price` |
| `product-name`, `product-price` | card text |
| `rating`, `rating-stars`, `rating-review-count` | rating; stars are a `role="img"` named "Rated X out of 5" |
| `product-list`, `product-list-grid`, `product-list-heading` | the home/admin product list |

### Search results (`/searchresults/:query?`)

| Test id | Element |
| --- | --- |
| `search-page` | page root |
| `search-results-heading` | `Search results for "<query>"` |
| `search-results-count` | count, with `data-result-count` and `data-search-query` |
| `search-results-list` | results grid (absent when there are no matches) |
| `search-no-results` | empty-state message |
| `search-filters`, `clear-filters-button` | filter panel |
| `price-filter-group`, `price-filter-<range>` | price radios, e.g. `price-filter-any`, `price-filter-50-to-150` |

The `:query` segment is **optional**. An empty search lands on
`/searchresults/` and lists everything instead of falling through to an
unmatched route and rendering a blank page.

### Category page (`/category/:cat`)

`category-page` (carries `data-category`), `category-heading`,
`category-results-count`, `category-results-list`, `category-no-results`,
`category-filters`.

### Product page (`/products/product/:id`)

`product-page` (carries `data-product-id` / `-name` / `-price`),
`product-page-name`, `product-page-price`, `product-page-description`,
`product-page-total`, `product-page-stock`, `product-qty-select`,
`add-to-cart-button`, `back-to-results-link`.

### Cart (`/cart/:id?`)

`cart-page`, `cart-items` (carries `data-item-count`), `cart-item` (carries
`data-product-id` / `-name`), `cart-item-link`, `cart-item-qty`,
`cart-item-subtotal`, `cart-item-remove` (named "Remove `<name>` from cart"),
`cart-subtotal`, `proceed-to-checkout-button`, `cart-empty-message`,
`go-shopping-link`, `back-to-home-link`.

### Checkout

| Page | Test ids |
| --- | --- |
| Progress bar | `checkout-steps`, `checkout-step-{signin,shipping,payment,placeorder}` (each with `data-complete`) |
| Shipping | `shipping-page`, `shipping-form`, `shipping-fullname-input`, `shipping-address-input`, `shipping-city-input`, `shipping-postalcode-input`, `shipping-country-input`, `shipping-continue-button` |
| Payment | `payment-page`, `payment-form`, `payment-method-paypal`, `payment-method-stripe`, `payment-continue-button` |
| Place order | `place-order-page`, `order-item`, `order-item-link`, `summary-items-price`, `summary-shipping-price`, `summary-tax-price`, `summary-total-price`, `place-order-button` |
| Order details | `order-details-page` (carries `data-order-id`), `order-id`, `order-paid-status`, `order-delivered-status`, `order-pay-section`, the same `summary-*` ids |
| Order history | `order-history-page`, `order-history-table` (carries `data-result-count`), `order-history-row` (carries `data-order-id`), `view-order-details-button` |

### Auth

| Page | Test ids |
| --- | --- |
| Sign in | `signin-page`, `signin-form`, `signin-email-input`, `signin-password-input`, `signin-submit-button`, `create-account-link` |
| Register | `register-page`, `register-form`, `register-name-input`, `register-email-input`, `register-password-input`, `register-confirm-password-input`, `register-submit-button`, `signin-link` |
| Profile | `profile-page`, `profile-form`, `profile-name-input`, `profile-email-input`, `profile-password-input`, `profile-confirm-password-input`, `profile-update-button` |

### Status

| Test id | Element |
| --- | --- |
| `loading-indicator` | spinner, `role="status"` with a "Loading" label and `aria-busy` |
| `message-info` / `message-success` / `message-danger` | default `MessageBox` ids; `danger` is `role="alert"`, the rest `role="status"` |

`MessageBox` takes a `testId` prop to override that default — use it when a
page has more than one message and a test needs to tell them apart.

## Demo logins

The app runs against an in-browser mock API (`src/mock/`), so no server is
needed. Passwords are plaintext demo values.

| Email | Password | Role |
| --- | --- | --- |
| `admin2023@gmail.com` | `1234` | admin |
| `rohan67@gmail.com` | `1234` | customer |

## Known environment snag

The first seed product's image is hosted on `cnet1.cbsistatic.com`, which some
test runners block by network policy (`PolicyDenied`). It is cosmetic — a broken
`<img>` on the HP Laptop card — and does not affect any assertion, since the
card's name, price, and link all come from local data. Swap that URL for a
base64 image like the other entries in `src/mock/products.js` if the noise in
run logs is a problem.
