import React, { createContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

const initialState = {
    items: [], // { id, product_name, product_cost, product_photo, quantity }
}

function cartReducer(state, action) {
    switch (action.type) {
        case 'INITIALIZE':
            return { ...state, items: action.payload }
        case 'ADD_ITEM': {
            const item = action.payload
            const exists = state.items.find((i) => i.id === item.id)
            if (exists) {
                return {
                    ...state,
                    items: state.items.map((i) =>
                        i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
                    ),
                }
            }
            return { ...state, items: [...state.items, { ...item, quantity: item.quantity || 1 }] }
        }
        case 'REMOVE_ITEM':
            return { ...state, items: state.items.filter((i) => i.id !== action.payload) }
        case 'INCREMENT':
            return {
                ...state,
                items: state.items.map((i) => (i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i)),
            }
        case 'DECREMENT':
            return {
                ...state,
                items: state.items
                    .map((i) => (i.id === action.payload ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))
                    .filter((i) => i.quantity > 0),
            }
        case 'CLEAR':
            return { ...state, items: [] }
        default:
            return state
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState)

    // persist to localStorage
    useEffect(() => {
        try {
            const raw = localStorage.getItem('cart')
            if (raw) {
                dispatch({ type: 'INITIALIZE', payload: JSON.parse(raw) })
            }
        } catch (e) {
            // ignore
        }
    }, [])

    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(state.items))
        } catch (e) {
            // ignore
        }
    }, [state.items])

    const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item })
    const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id })
    const increment = (id) => dispatch({ type: 'INCREMENT', payload: id })
    const decrement = (id) => dispatch({ type: 'DECREMENT', payload: id })
    const clear = () => dispatch({ type: 'CLEAR' })

    const totals = (() => {
        const totalItems = state.items.reduce((s, i) => s + i.quantity, 0)
        const totalCost = state.items.reduce((s, i) => s + i.quantity * Number(i.product_cost), 0)
        return { totalItems, totalCost }
    })()

    return (
        <CartContext.Provider value={{ items: state.items, addItem, removeItem, increment, decrement, clear, totals }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartContext
