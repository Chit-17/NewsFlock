import React, {useState} from 'react'
import { useHistory,withRouter} from 'react-router-dom'
import logo from './logo.png';

const Signup = () => {
    const [credentials, setCredentials] = useState({name:"",email: "", password: ""})
    let history = useHistory();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const {name,email,password,cpassword}=credentials;
        const response = await fetch("http://localhost:5000/api/auth/createuser", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({name,email,password})
        });
        const json = await response.json()
        console.log(json);
        if (json.success){
            // Save the auth token and redirect
            localStorage.setItem('token', json.authtoken); 
            history.push("/news");

        }
        else{
            alert("Invalid credentials");
        }
    }

    const onChange = (e)=>{
        setCredentials({...credentials, [e.target.name]: e.target.value})
    }
  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <form onSubmit={handleSubmit}>
          <div className="auth-brand">
            <span className="auth-brand-news">News</span>
            <span className="auth-brand-flock">Flock</span>
          </div>
          <img
            className="mx-auto"
            src={logo}
            alt="NewsFlock Logo"
            style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto', width: '120px', height: '60px', marginTop: '10px', objectFit: 'contain' }}
          />
          <br />

          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" className="custom-input" id="name" name="name" onChange={onChange} required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="custom-input" id="email" name="email" onChange={onChange} required />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="custom-input" id="password" name="password" onChange={onChange} minLength={5} required />
          </div>
          <div className="mb-3">
            <label htmlFor="cpassword" className="form-label">Confirm Password</label>
            <input type="password" className="custom-input" id="cpassword" name="cpassword" onChange={onChange} minLength={5} required />
          </div>
          
          <button type="submit" className="custom-btn mt-3">Sign Up</button>
          
          <div className="auth-footer">
            Already have an account? <a href="/">Login</a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default withRouter(Signup);
