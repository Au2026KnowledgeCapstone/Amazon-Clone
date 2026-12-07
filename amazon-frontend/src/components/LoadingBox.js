import React from 'react'
import LoopIcon from '@material-ui/icons/Loop';
import "../styles/LoadingBox.css"

const LoadingBox = () => {
    return (
        <div className="loading-box"
        role="status"
        aria-live="polite"
        aria-busy="true"
        data-testid="loading-indicator">
            <LoopIcon aria-hidden="true"/>
            <span className="visually-hidden">Loading</span>
        </div>
    )
}

export default LoadingBox
