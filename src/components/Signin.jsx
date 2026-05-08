import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
    // declare our state here 
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    // DEFINE 3 STEPS FOR POSTING DATA 
      const[loading, setLoading] =useState("")
      const [success, setSuccess] =useState("")
      const[error, setError] = useState("")
    //   function to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault ()
        setLoading("please wait....")

        // create an empty digital envelope 
        const formdata = new FormData ()
        formdata.append ("email",email)
        formdata.append ("password",password)
        try {
            const response = await axios.post("http://nicodemuskifaru.alwaysdata.net/api/signin", formdata)
            setSuccess(response.data.message)
            setLoading("")
            
        } catch (error) {
          setError(error.message)
          setLoading("")
            
        }
        

    }
    

    

  return (
    <div className='row mt-2 justify-content-center montez-regular'>
        <div className='  col-md-6 card shadow bg-dark text-info'>
            <h1 className=''>Signin</h1> <br />
            {/* bind the states */}
            <h2 className='text-warning tinos-regular'> {loading}</h2>
            <h2 className='text-success tinos regular'>{success}</h2>
            <h2 className='text-danger tinos-regular'> {error}</h2>

            <form action="" onSubmit={handlesubmit}>
                <input type="text"  placeholder=' 📧 Email' className='form-control' onChange={(e)=>setEmail (e.target.value) } /><br />
              <input type="password" placeholder=' 🔑 Password' className='form-control text-danger'onChange={(e)=>setPassword (e.target.value)} /> <br />
            <button type='submit'className='btn btn-info w-100'>Sign in</button> <br />
                <p className='text-info'>Don't have an account?  <Link to="/signup"  className='text-info'> Signup</Link> </p>
            </form>

        </div>

    </div>
  )
}

export default Signin