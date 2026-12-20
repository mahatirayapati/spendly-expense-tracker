import {useState} from "react";
import {useNavigate} from "react-router-dom";
import "./Auth.css";

function Auth(){
    const navigate=useNavigate();
    const [isLogin,setIsLogin]=useState(true);
    return(
        <div className="auth-container">
            <div className="auth-card">
                <h1>Spendly</h1>
                <p className="auth-subtitle">
          Manage your money, your way.
        </p>

        <div className="auth-toggle">
            <button
            className={isLogin?"active":""}
            onClick={()=>setIsLogin(true)}
            >
                Login 
            </button>
            <button
            className={!isLogin?"active":""}
            onClick={()=>setIsLogin(false)}
            >
              Sign Up
            </button>
        </div>
        <h2>{isLogin?"Welcome Back!":"Create Your Account"}</h2>
        <p>
            {isLogin?"Login to continue to Spendly":"Start managing your expenses today!"}

        </p>
        {!isLogin &&(
            <input type="text" placeholder="Full Name" />

        )}
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button className="auth-submit"
        onClick={()=>navigate("/dashboard")}
        >
            {isLogin?"Login":"Create Account"}
        </button>
         <a 
         href="/"
         id="back-to-landing"
         onClick={(e)=>{
            e.preventDefault();
            navigate("/");
         }}>
            Back to Landing</a>
            </div>
           
        </div>
    );
}
export default Auth;