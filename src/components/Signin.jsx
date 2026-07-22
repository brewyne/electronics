import axios from 'axios'
import {useState} from'react'
import { Link,useNavigate} from "react-router-dom"

const Signin=()=>{
    let navigate = useNavigate ()
    // declare here
    const[email,setemail]=useState("")
    const[password,setpassword]=useState("")
    // Postin states 
    const[loading,setLoading]=useState("")
    const[succes,setSuccess]=useState("")
    const[error,seterror]=useState("")
    const [showPassword, setShowPassword] = useState(false);
    // function of signin 
    const handlesubmit =async (e) =>{
        e.preventDefault()
        setLoading("wait a  for moment...")
        // create an envelope 
        const formdata =new FormData()
        formdata.append("email",email)
        formdata.append("password",password)
        try {
            const response = await axios.post("https://muchori.alwaysdata.net/api/signin",formdata)
            setSuccess (response.data.message)
            setLoading ("")
            // redirect user to getproduct page 
            // nb upon login successful 
            if(response.data.user){
                //  it means login successful
                navigate("/") 
            }
        } catch (error) {
            seterror ("something wentwrong!")
            setLoading("")
            
        }

    }
    return(
        <div className="row justify-content-center mt-3">
            <div className="col-md-6 card shadow p-5">
                <h3 className="text-center">Sign in</h3>
                {/* declare here */}
                <h3 className='text-warning'>{loading}</h3>
            <h3 className='text-success'>{succes}</h3>
            <h3 className='text-danger'>{error}</h3>
                <form action="" onSubmit={handlesubmit}>
                    <input type="email" className="form-control" placeholder="📧Email" onChange={(e)=>setemail(e.target.value)} /> <br />
                    {/* <input type="password"className="form-control" placeholder="🔑Password"onChange={(e)=>setpassword(e.target.value)}/><br /> */}
                    <div className="input-group">
                    <input type={showPassword? "text" : "password"} className="form-control" placeholder="🔑Enter password" onChange={(e)=>setpassword(e.target.value)}/>
                    <span className="input-group-text"
                        style={{ cursor: "pointer" }} onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "🙈" : "👁️"}
                    </span>
                </div> <br />
                    <button className="btn btn-primary w-100">signin</button>
                    <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                    
                </form>
            </div>
       
        </div>
    )
}
export default Signin