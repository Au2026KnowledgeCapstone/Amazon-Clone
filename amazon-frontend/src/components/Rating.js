import React from 'react'
import StarIcon from '@material-ui/icons/Star';
import StarBorderIcon from '@material-ui/icons/StarBorder';
import StarHalfIcon from '@material-ui/icons/StarHalf';
import "../styles/Rating.css"


const Rating = (props) => {

    const {rating, numRev} = props;

    return (
        <div className="rating-container" data-testid="rating" data-rating={rating} data-reviews={numRev}>

            <div className="rating"
            role="img"
            aria-label={`Rated ${rating} out of 5`}
            data-testid="rating-stars">
                { (rating>=1)
                ? <StarIcon aria-hidden="true"/>
                : (rating === 0.5)
                ? <StarHalfIcon aria-hidden="true"/>
                : <StarBorderIcon aria-hidden="true"/>
                }

                { (rating>=2)
                ? <StarIcon aria-hidden="true"/>
                : (rating === 1.5)
                ? <StarHalfIcon aria-hidden="true"/>
                : <StarBorderIcon aria-hidden="true"/>
                }

                { (rating>=3)
                ? <StarIcon aria-hidden="true"/>
                : (rating === 2.5)
                ? <StarHalfIcon aria-hidden="true"/>
                : <StarBorderIcon aria-hidden="true"/>
                }

                { (rating>=4)
                ? <StarIcon aria-hidden="true"/>
                : (rating === 3.5)
                ? <StarHalfIcon aria-hidden="true"/>
                : <StarBorderIcon aria-hidden="true"/>
                }

                { (rating===5)
                ? <StarIcon aria-hidden="true"/>
                : (rating === 4.5)
                ? <StarHalfIcon aria-hidden="true"/>
                : <StarBorderIcon aria-hidden="true"/>
                }
            </div>

            <span data-testid="rating-review-count">{numRev} reviews</span>


        </div>

    )
}

export default Rating
