import { FormControlLabel, Radio, RadioGroup } from '@material-ui/core';
import React, {useState} from 'react'
import "../styles/PriceCheckBox.css"


// Turns "Rs.1000 to Rs.5000" into "rs-1000-to-rs-5000" so each option gets a
// stable test id that does not depend on list order.
const slug = (name) => String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const PriceCheckBox = (props) => {

    const [value, setValue] = useState('0');

    const handleToggle = (value) => {
        setValue(value);
        props.handleFilters(value);
    }

    return (
        <div className="price-range-container"
        role="radiogroup"
        aria-labelledby={props.labelledBy}
        aria-label={props.labelledBy ? undefined : 'Filter by price'}
        data-testid="price-filter-group">
            {props.list.map((price, index)=>(
                <span className="price-range-checkbox" key={price.id}>

                    <RadioGroup defaultValue="Any" name="priceRange" value={value}
                    onChange = {() => handleToggle(price.id)}>

                        <FormControlLabel
                        value={price.id}
                        control={<Radio inputProps={{
                            'aria-label': `Price range ${price.name}`,
                            'data-testid': `price-filter-${slug(price.name)}`,
                        }} />}
                        label={price.name} />

                    </RadioGroup>
                </span>
            ))}
        </div>
    )
}

export default PriceCheckBox
