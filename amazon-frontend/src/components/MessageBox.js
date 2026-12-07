import React from 'react'
import "../styles/MessageBox.css"

const MessageBox = (props) => {
    const variant = props.variant || 'info';

    return (
        <div className={`alert alert-${variant}`}
        role={variant === 'danger' ? 'alert' : 'status'}
        data-testid={props.testId || `message-${variant}`}
        data-variant={variant}>
            {props.children}
        </div>
    )
}

export default MessageBox
