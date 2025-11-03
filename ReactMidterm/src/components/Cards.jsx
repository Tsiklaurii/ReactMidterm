import React from 'react'

export const Front = (props) => {
    return (
        <div className='front'>
            <div className='cir'></div>
            <h1>{props.number}</h1>
            <p>{props.name}</p>
            <p>{props.month}</p>
            <p>{props.year}</p>
        </div>
    )
}

export const Back = (props) => {
    return (
        <div className='back'>
            <div className='cvc_top'></div>
            <div className='cvc_div'>
                <h4>{props.cvc}</h4>
            </div>
            <div className='cvc_bottom'></div>
        </div>
    )
}