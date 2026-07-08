import axios from 'axios'
import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel';
import Footer from './Footer';
import Navbar from './Navbar';
import BikeChatbot from './BikeChatbot';
import CartContext from '../context/CartContext'

const Getproduct = () => {
    let navigate = useNavigate();
    // declare our states here 
    const [loading, setLoading] = useState("")
    const [products, setProducts] = useState([])
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [sortOption, setSortOption] = useState("");

    const filtered_products = products.filter((item) => item.product_name.toLowerCase().includes(search.toLowerCase()) || item.product_name.toLowerCase().includes(search.toLowerCase()));

    // SORTING LOGIC GOES HERE 
    const sorted_products = [...filtered_products].sort((a, b) => {
        if (sortOption === "price_low_high") {
            return a.product_cost - b.product_cost;
        }
        if (sortOption === 'price_high_low') {
            return a.product_cost - b.product_cost;
        }
        if (sortOption === "name_asc") {
            return a.product_name.localeCompare(b.product_name)
        }
        if (sortOption === "name_desc") {
            return a.product_name.localeCompare(a.product_name)
        }
        return 0;
    });
    const [visibleCount, setVisibleCount] = useState(8);
    const [open, setOpen] = useState("false");

    // function to get products
    const getproducts = async () => {
        setLoading("Please wait ........")




        try {
            const response = await axios.get("http://nicodemuskifaru.alwaysdata.net/api/getproducts")
            setProducts(response.data)
            setLoading("")

        } catch (error) {
            setError(error.message)
            setLoading("")

        }
    }

    // call the function 
    useEffect(() => {
        getproducts()

    }, [])

    console.log(products);
    const imagepath = "http://nicodemuskifaru.alwaysdata.net/static/images/"
    return (
        <div className="container-fluid ">
            <div className='row'>
                {/* navbar goes here  */}




                {/* carousel goes here  */}
                <Carousel />
                {/* SEARCH AND SORT UI GOES HERE  */}
                <div className='col-md-4 m-4'>
                    <input
                        className='form-control'
                        type='search'
                        placeholder='Search products...'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                {/* SORT DROPDOWN  */}
                <div className='col-md-4 m-4'>
                    <select
                        className='form-control'
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}>
                        <option value="">Sort Products</option>
                        <option value="price_low_high">Price: Low - High</option>
                        <option value="price_high_low">Price:High - Low</option>
                        <option value="name_asc">Product Name: A - Z</option>
                        <option value="name_desc">Product Name: Z - A</option>
                    </select>
                </div>

                <div className="row justify-content-center mt-3 mb-3">

                </div>

                <h1 className='text-info tinos-bold-italic'>Available products</h1>
                {/* bind the states  */}
                <h2 className='text-warning text-center'>{loading}</h2>
                <h2 className='text-danger text-center'>{error}</h2>

                {sorted_products.slice(0, visibleCount).map((products) => (
                    <div className="col-md-3 mb-3" key={products.id || products.product_id || products._id || products.product_name}>
                        <div className='card shadow h-100'>

                            {/* image goes here with fixed height for consistent cards */}
                            <img src={imagepath + products.product_photo} alt={products.product_name} className="card-img-top product-card-img" />

                            {/* card body goes here - flex column so actions sit at bottom */}
                            <div className="card-body d-flex flex-column bg-dark text-light">
                                {/* product name */}
                                <h2 className='tinos-bold-italic mb-2'>{products.product_name}</h2>

                                {/* product description */}
                                <p className='text-info tinos-regular flex-grow-1'>{products.product_description}</p>

                                {/* price */}
                                <div className="mb-2">
                                    <b className='text-warning'>Ksh {products.product_cost}</b>
                                </div>

                                {/* actions pinned to bottom */}
                                <div className="mt-auto">
                                    <button className='btn btn-success w-100 mb-2' onClick={() => navigate("/Makepayment", { state: { products } })}>Purchase Now</button>
                                    <AddToCartButton product={products} imagepath={imagepath} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}


                <div className="text-center mt-3">
                    {visibleCount < filtered_products.length && (
                        <button
                            className="btn btn-primary"
                            onClick={() => setVisibleCount(visibleCount + 8)}>
                            Load More
                        </button>
                    )}


                </div>

            </div>
            <BikeChatbot />
            <Footer />
        </div>
    )
}

export default Getproduct


// small helper to add products to cart
function AddToCartButton({ product, imagepath }) {
    const { addItem } = React.useContext(CartContext)
    const [added, setAdded] = React.useState(false)
    const add = () => {
        const item = {
            id: product.id || product.product_id || product._id || product.product_name,
            product_name: product.product_name,
            product_cost: product.product_cost,
            product_photo: imagepath + product.product_photo,
            quantity: 1,
        }
        addItem(item)
        // show a non-blocking confirmation on the button for a short time
        setAdded(true)
        setTimeout(() => setAdded(false), 1800)
    }
    return (
        <button className={`btn ${added ? 'btn-success' : 'btn-outline-warning'} w-100`} onClick={add} aria-pressed={added}>
            {added ? 'Added 17' : 'Add to Cart'}
        </button>
    )
}