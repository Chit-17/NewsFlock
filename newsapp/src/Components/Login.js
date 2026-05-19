import React, {useState} from 'react'
import { useHistory,withRouter} from 'react-router-dom'
import logo from './logo.png';

const Login = (props) => {
    const [credentials, setCredentials] = useState({email: "", password: ""}) 
    let history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({email: credentials.email, password: credentials.password})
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
                    
                    <div className="mb-4">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input type="email" className="custom-input" value={credentials.email} onChange={onChange} id="email" name="email" required />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="custom-input" value={credentials.password} onChange={onChange} name="password" id="password" required />
                    </div>

                    <button type="submit" className="custom-btn">Sign In</button>
                    
                    <div className="auth-footer">
                        Don't have an account? <a href="/signup">Sign up</a>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default withRouter(Login);