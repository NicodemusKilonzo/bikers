import axios from 'axios'
import React,{useState,useEffect} from 'react'
import { useNavigate  } from 'react-router-dom'
import Carousel from './Carousel';
import Footer from './Footer';
import Navbar from './Navbar';
import BikeChatbot from './BikeChatbot';

const Getproduct = () => {
     let navigate  = useNavigate();  
    // declare our states here 
    const [loading,setLoading]= useState ("")
    const [products,setProducts]= useState ([])

    const [error,setError]= useState ("")

    const[search,setSearch]=useState ("")

    const filtered_products =products.filter((item)=>item.product_name.toLowerCase().includes (search.toLowerCase ())||item.product_name.toLowerCase().includes (search.toLowerCase()) );

    const [visibleCount, setVisibleCount] = useState(8);
    const [open, setOpen] = useState  ("false");

    // function to get products
    const getproducts = async ()=> {
        setLoading ("Please wait ........")
    

    try {
        const response = await axios.get("http://nicodemuskifaru.alwaysdata.net/api/getproducts")
        setProducts (response.data)
        setLoading ("")
        
    } catch (error) {
        setError(error.message)
        setLoading("")
        
    }
}
 
// call the function 
useEffect (() =>{
    getproducts()

},[])

console.log(products);
const imagepath="http://nicodemuskifaru.alwaysdata.net/static/images/"
  return (
    <div className="container-fluid ">
        <div className='row'>
            {/* navbar goes here  */}



            
            {/* carousel goes here  */}
            <Carousel/>

            <div className="row justify-content-center mt-3 mb-3">
  <input
    className="form-control w-50"
    type="search"
    placeholder="Search Products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
        
            <h1 className='text-info tinos-bold-italic'>Available products</h1>
            {/* bind the states  */}
            <h2 className='text-warning text-center'>{loading}</h2>
            <h2 className='text-danger text-center'>{error}</h2>

            {filtered_products.slice(0,visibleCount).map((products)=> (
                <div className=" col-md-3   mb-3">
                    <div className='card shadow h-100 '>

                    
                    {/* image goes here  */}
                    <img src={imagepath +products.product_photo} alt="" style={{height : "400px"}} />
                    {/* card body goes here  */}
                    <div className="card body  bg-danger bg-dark">
                        {/* product name goes here  */}
                        <h2 className='text-light montez-regular '>{products.product_name}</h2>
                        {/* product description goes here  */}
                        <p className='text-info tinos-regular '>{products.product_description}</p>

                        {/* product cost goes here  */}
                        <b className='text-warning'>Ksh {products.product_cost}</b><br />

                        {/* purchase now button  */}
                    <button className='btn btn-success w-100' onClick={()=>navigate("/Makepayment",{state: {products}})} >Purchase Now</button>
                    {/* load more button */}
                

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
         <BikeChatbot/>
        <Footer/>
    </div>
  )
}

export default Getproduct