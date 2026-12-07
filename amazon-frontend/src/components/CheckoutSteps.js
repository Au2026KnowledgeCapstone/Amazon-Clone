import React from 'react'
import "../styles/CheckoutSteps.css"

const CheckoutSteps = (props) => {
    const steps = [
        { key: 'signin', label: 'Sign In', done: !!props.step1 },
        { key: 'shipping', label: 'Shipping', done: !!props.step2 },
        { key: 'payment', label: 'Payment', done: !!props.step3 },
        { key: 'placeorder', label: 'Place Order', done: !!props.step4 },
    ];

    return (
        <nav className="steps-conatiner" aria-label="Checkout progress" data-testid="checkout-steps">
            {steps.map(({ key, label, done }) => (
                <div key={key}
                className={done ? 'active' : ''}
                data-testid={`checkout-step-${key}`}
                data-complete={done ? 'true' : 'false'}
                aria-current={done ? 'step' : undefined}>
                    {label}
                </div>
            ))}
        </nav>
    )
}

export default CheckoutSteps
