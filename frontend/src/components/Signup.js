import { useState } from "react"
import { useSignup } from "../hooks/useSignup"

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {signup, error, isLoading} = useSignup()

  const handleSubmit = async (e) => {
    e.preventDefault()

    await signup(email, password)
  }

  return (
    
    <div className="conatiner">
    
    <div className="row justify-content-center mt-5">
    
    <form className="col-6" onSubmit={handleSubmit}>
      
      <h3 className="text-center">Sign Up</h3>
      
  
        <label for='email' className='form-label mb-3'>Email address:</label>
        <input 
          type="email" 
          className='form-control mb-3'  
          id="email"
          onChange={(e) => setEmail(e.target.value)} 
          value={email} 
        />
        <label for='password' className='form-label mb-3'>Password:</label>
        <input 
          type="password"  
          className='form-control mb-3'  
          id="password"
          onChange={(e) => setPassword(e.target.value)} 
          value={password} 
        />

      <button className='btn btn-outline-primary' disabled={isLoading}>Sign up</button>
      {error && <div className="error">{error}</div>}
    </form> 

    </div>
    
    
    </div>
  )
}

export default Signup