import axios from 'axios'
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const Signin = () => {
  // declare our state here 
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  // DEFINE 3 STEPS FOR POSTING DATA 
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const { login } = useContext(AuthContext)

  //   function to handle submit 
  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading("please wait....")

    // create an empty digital envelope 
    const formdata = new FormData()
    formdata.append("email", email)
    formdata.append("password", password)
    try {
      const response = await axios.post("http://nicodemuskifaru.alwaysdata.net/api/signin", formdata)
      setSuccess(response.data.message)
      setLoading("")
      // if API returns user data/token, store it in auth
      if (response.data && response.data.user) {
        login(response.data.user)
      }
      // navigate home after a short delay
      setTimeout(() => navigate('/'), 700)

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
          <input type="text" placeholder=' 📧 Email' className='form-control' onChange={(e) => setEmail(e.target.value)} /><br />
          <input type="password" placeholder=' 🔑 Password' className='form-control text-danger' required onChange={(e) => setPassword(e.target.value)} /> <br />
          <button type='submit' className='btn btn-info w-100'>Sign in</button> <br />
          <p className='text-info'>Don't have an account?  <Link to="/signup" className='text-info'> Signup</Link> </p>
        </form>

      </div>

    </div>
  )
}

export default Signin