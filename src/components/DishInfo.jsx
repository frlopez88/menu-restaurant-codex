import React from 'react'

export const DishInfo = ({ name, description, price }) => {
    return (
        <>
            <div className="card" >
                <div className="card-body">
                    <h5 className="card-title">{name}</h5>
                    <p className="card-text">{description}</p>
                    <p>${price}</p>
                </div>
            </div>
        </>
    )
}
