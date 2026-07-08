import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from "react-router-dom"


const Makepayment = () => {
    const { singleproduct, cartItems, totals } = useLocation().state || {}

    const imagepath = "http://nicodemuskifaru.alwaysdata.net/static/images/"

    // declare our states here 
    const [phone, setPhone] = useState("")
    // 3 states for posting data 
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    const amount = totals?.totalCost || singleproduct?.product_cost || 0

    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait .....")

        // create an empty digital envelope 
        const formdata = new FormData()
        formdata.append("phone", phone)
        formdata.append("amount", amount)

        // optionally include cart items as JSON if needed by backend
        if (cartItems) {
            formdata.append("cart", JSON.stringify(cartItems))
        }

        try {
            const response = await axios.post("http://nicodemuskifaru.alwaysdata.net/api/mpesa_payment", formdata)
            setSuccess(response.data.message)
            setLoading("")

        } catch (error) {
            setError(error.message)
            setLoading("")

        }

    }

    return (
        <div className="row justify-content-center">
            <h1 className='text-success'>Make payment - Lipa Na Mpesa</h1>
            <div className='col-md-8 card shadow p-4 bg-dark text-info'>
                {/* If singleproduct is present show image/info, otherwise if cartItems present show summary */}
                {singleproduct && (
                    <>
                        {/* image on top, visually above everything */}
                        <img
                            className="makepayment-image my-3"
                            src={
                                (singleproduct.product_photo && singleproduct.product_photo.startsWith('http'))
                                    ? singleproduct.product_photo
                                    : imagepath + singleproduct.product_photo
                            }
                            alt={singleproduct.product_name}
                        />
                        <h5 className='text-info text-start mt-2'>{singleproduct.product_name}</h5>
                        <p className='text-start'>{singleproduct.product_description}</p>
                        <b className='text-start text-warning'> Ksh {singleproduct.product_cost}</b>
                    </>
                )}

                {cartItems && (
                    <div>
                        <h5 className='text-info'>Cart Checkout ({totals?.totalItems} items)</h5>
                        <ul className='list-group mb-3'>
                            {cartItems.map((it) => (
                                <li key={it.id} className='list-group-item d-flex justify-content-between align-items-center'>
                                    <div className='d-flex align-items-center'>
                                        <img
                                            src={
                                                (it.product_photo && it.product_photo.startsWith('http'))
                                                    ? it.product_photo
                                                    : process.env.PUBLIC_URL + '/images/' + it.product_photo
                                            }
                                            alt={it.product_name}
                                            style={{ width: 64, height: 48, objectFit: 'cover' }}
                                            className='me-3'
                                        />
                                        <span>{it.product_name} x {it.quantity}</span>
                                    </div>
                                    <span>Ksh {it.product_cost * it.quantity}</span>
                                </li>
                            ))}
                        </ul>
                        <b className='text-warning'> Total: Ksh {totals?.totalCost}</b>
                    </div>
                )}

                <h2 className='text-warning'> {loading}</h2>
                <h2 className='text-success'> {success}</h2>
                <h2 className='text-danger'>{error}</h2>

                <form action="" onSubmit={handlesubmit}>

                    <input type="number" className='form-control' placeholder='Enter phone 254xxxxxxxxx' onChange={(e) => setPhone(e.target.value)} /><br />
                    <button type='submit' className='btn btn-success w-100'>Make payment</button>
                </form>

            </div>
        </div>
    )
}

export default Makepayment
