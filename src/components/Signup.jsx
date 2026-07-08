import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declare our state here 
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  
  // three states for posting data 
  const[loading, setLoading] =useState("")
  const [success, setSuccess] =useState("")
  const[error, setError] = useState("")
  const[strength,setStrength] =useState("")

  // function to handle Submit 
  const handlesubmit = async (e) =>{
  e.preventDefault()
  setLoading("please wait...")
  // create an empty digital envelope 
   const formdata = new FormData()
   formdata.append("username", username) 
   formdata.append ("email", email)
   formdata.append("password",password)
   formdata.append("phone",phone)
   try {
   const response = await axios.post("http://nicodemuskifaru.alwaysdata.net/api/signup", formdata)
   setSuccess(response.data.message) 
   setLoading("")
   } catch(error) {
    setError(error.message)
    setLoading("")
    
   }
  }

const checkPasswordStrength =(password) => {
  if (password.length < 4) {
    setStrength("Weak");

  } else if (password.length < 8) {
    setStrength("Medium");
  } else {
    setStrength("Strong")
  }
  
}




// hello 







  return (
    <div className='row mt-2 justify-content-center montez-regular'>
      <div className='col-md-6 card shadow bg-dark text-info'>
        <h1 >Signup 👤</h1>
        {/* bind the states */}
       <h2 className="text-warning">{loading}</h2>
       <h2 className="text-success"> {success}</h2>
       <h2 className="text-danger"> {error} </h2>
        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder=' 👤  Enter username' className='form-control'required  onChange={(e)=>setUsername (e.target.value)}/> <br />
          <input type="email" placeholder=' 📧  Enter Email' className='form-control' required  onChange={(e) =>setEmail(e.target.value)}/><br />
          <input type="password" placeholder=' 🔑  Enter password' className='form-control' required  
          
          onChange={(e) =>{
            setPassword (e.target.value)
            checkPasswordStrength (e.target.value);
          
          }}
          
          /><br />

          { password && (
            <p 
             style={{
              color:
              strength == "Weak"
              ? "red"
              : strength == "Medium"
              ? "orange"
              :  "green",

             }}
             >
              password strength : {strength}

            </p>
          )}





          <input type="phone" placeholder=' 📱  Enter phone' className='form-control' required onChange={(e) =>setPhone (e.target.value)} /><br />
          <button  type= 'submit'className='btn btn-info w-100'>Signup</button><br />
          <p className='text-info'>Already have an acount?  <Link to="/signin" className='text-info' > Signin</Link> </p>
        </form>
      </div>
    </div>

  )
}

export default Signup    
