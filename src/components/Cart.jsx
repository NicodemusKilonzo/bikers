import React, { useContext } from 'react'
import CartContext from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
    const { items, removeItem, increment, decrement, clear, totals } = useContext(CartContext)
    const navigate = useNavigate()

    if (!items || items.length === 0) {
        return (
            <div className="container mt-4">
                <h2 className='text-info'>Your cart is empty</h2>
            </div>
        )
    }

    return (
        <div className="container mt-4 cart-page">
            <h2 className="mb-3 text-light">Your Cart</h2>
            <div className="list-group">
                {items.map((it) => (
                    <div key={it.id} className="list-group-item cart-item bg-transparent">
                        <div className="cart-card">
                            <div className="cart-card-left">
                                <img
                                    src={
                                        (it.product_photo && it.product_photo.startsWith('http'))
                                            ? it.product_photo
                                            : (it.product_photo ? process.env.PUBLIC_URL + '/images/' + it.product_photo : '')
                                    }
                                    alt={it.product_name}
                                    className="cart-thumb mb-2"
                                />
                            </div>

                            <div className="cart-card-right">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <div>
                                        <h5 className="cart-title">{it.product_name}</h5>
                                        {it.product_description && <p className="cart-desc">{it.product_description}</p>}
                                    </div>
                                    <div className="text-end">
                                        <span className="price-badge">Ksh {it.product_cost}</span>
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="cart-controls">
                                        <div className="btn-group" role="group">
                                            <button className="btn btn-sm btn-outline-light" onClick={() => decrement(it.id)}>-</button>
                                            <button className="btn btn-sm btn-dark" disabled>{it.quantity}</button>
                                            <button className="btn btn-sm btn-outline-light" onClick={() => increment(it.id)}>+</button>
                                        </div>
                                    </div>

                                    <div className="text-end">
                                        <p className="total-price mb-2">Total: Ksh {it.product_cost * it.quantity}</p>
                                        <button className="btn btn-sm btn-outline-danger remove-btn" onClick={() => removeItem(it.id)}>Remove</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-3 d-flex justify-content-between align-items-center">
                <div>
                    <button className=" bg-danger text-dark  btn btn-outline-danger me-2" onClick={() => clear()}>Clear Cart</button>
                </div>
                <div>
                    <h4>Total ({totals.totalItems} items): Ksh {totals.totalCost}</h4>
                    <button className="btn btn-primary" onClick={() => navigate('/makepayment', { state: { cartItems: items, totals } })}>Checkout</button>
                </div>
            </div>
        </div>
    )
}

export default Cart
