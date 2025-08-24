import { useState } from "react"
import { useLogin } from "../hooks/useLogin"

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {login, error, isLoading} = useLogin()

  const handleSubmit = async (e) => {
    e.preventDefault()

    await login(email, password)
  }

  return (
    
    <div className="container ">
    
    
    <div className="row justify-content-center mt-5">
    
    <form className="col-9 col-md-6 border border-black p-3 rounded"onSubmit={handleSubmit}>
    
        
        <h3 className="text-center">Login</h3>  
        
 
      
        <label htmlFor='email' className='form-label mb-3'>Email address:</label>
        <input 
          type="email" 
          className='form-control mb-3'  
          id="email"
          onChange={(e) => setEmail(e.target.value)} 
          value={email} 
        />
        <label htmlFor='password' className='form-label mb-3'>Password:</label>
        <input 
          type="password"  
          className='form-control mb-3'  
          id="password"
          onChange={(e) => setPassword(e.target.value)} 
          value={password} 
        />

        <button className='btn btn-outline-primary' disabled={isLoading}>Login</button>
        {error && <div className="error">{error}</div>}
    
    
      </form>  

      </div>

    </div>
  )
} 

export default Login