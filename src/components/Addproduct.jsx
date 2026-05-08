import axios from 'axios'
import React,{useState} from 'react'

const Addproduct = () => {
    // declare our states here 
    const[Product_name, setProductName] =useState("")
    const[Product_description, setProductDescription] =useState("")
    const[Product_cost, setProductCost] =useState("")
    const[Product_photo, setProductPhoto] =useState("")

    // 3 steps for posting data 
    const [loading,setLoading] = useState("")
    const [success,setSuccess] = useState("")
    const [error,setError] = useState("")

// function to handle submit
const handlesubmit = async (e) => {
    e.preventDefault ()
      setLoading ("Please wait....")

// create an empty digital envelope 
    const formdata = new FormData ()
    formdata.append ("product_name", Product_name)
    formdata.append ("product_description",Product_description)
    formdata.append ("product_cost", Product_cost)
    formdata.append ("product_photo", Product_photo)

try {
    const response = await axios.post("http://nicodemuskifaru.alwaysdata.net/api/add_product",formdata)
    setSuccess(response.data.message)
    setLoading("")
} catch (error) {
    setError(error.message)
    setLoading("")
    
}


}

  return (
<div className='row justify-content-center  mt-2 montez-regular'>
    <div className='col-md-8 card shadow p-4 bg-dark text-info'>
    <h1 className='text-info'>Add products</h1>

    {/* bind the states  */}
    
            <h2 className='text-warning'> {loading}</h2>
            <h2 className='text-success'>{success}</h2>
            <h2 className='text-danger'> {error}</h2>

    <form action="" onSubmit={handlesubmit}>
        <input type="text" placeholder='Enter Product Name' className='form-control'  onChange={(e) =>setProductName (e.target.value)}/> <br />
        <textarea name="" id="" className='form-control' placeholder='Enter Product Description' onChange={(e) =>setProductDescription (e.target.value)}></textarea><br />
        <input type="number" placeholder='Enter Product Cost' className='form-control' onChange={(e) =>setProductCost (e.target.value)} /> <br />
        <input type="file" accept='images/*' 
         className='form-control' onChange={(e)=>setProductPhoto(e.target.files[0])} /> <br />
        <button type='submit' className=' btn btn-info w-100'>Add Product</button>



    </form>
    </div>
</div>
  )
}

export default Addproduct