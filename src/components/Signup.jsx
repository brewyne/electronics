import axios from 'axios'
import {useState} from 'react'
import { Link } from "react-router-dom"

const Signup=()=>{
    // declare the state   here 
    const[username,setusername]=useState("")
    const[email,setemail]=useState("")
    const[password,setpassword]=useState("")
    const[phone,setphone]=useState("")
    // 3 states for posting data 
    const [loading,setLoading]=useState("")
    const [success,setSuccess]=useState("")
    const[error,seterror]=useState("")
    // state for showing and hiding password 
    const [showPassword, setShowPassword] = useState(false);
    // funcrion to signup 
    const handlesubmit= async (e) =>{
        e.preventDefault()
        setLoading("please wait.......")
        // create an empty digital envelope to store user inputs 
        const formdata =new FormData()
        formdata.append("username",username)
        formdata.append("email",email)
        formdata.append("password",password)
        formdata.append("phone",phone)
        try {
          const response = await axios.post("https://muchori.alwaysdata.net/api/signup",formdata) 
          setSuccess(response.data.message)
          setLoading("")

        } catch (error) {
            seterror("something went wrong")
            setLoading("")
            
        }

    }
    // error state 
    return(
        <div className="row justify-content-center mt-4">
        <div className="col-md-6 card shadow p-5">
            <h1 className="text-info text-center">Signup👤</h1>
            {/* Bind states here */}
            <h3 className='text-warning'>{loading}</h3>
            <h3 className='text-success'>{success}</h3>
            <h3 className='text-danger'>{error}</h3>
            <form action="" onSubmit={handlesubmit}>
                <input type="text" className="form-control" placeholder="👤Enter Username"onChange={(e)=>setusername(e.target.value)} /><br />


                <input type="email" className="form-control" placeholder="📧Enter email" onChange={(e)=>setemail(e.target.value)}/> <br />


                {/* <input type="password" className="form-control" placeholder="🔑Enter password" onChange={(e)=>setpassword(e.target.value)}/> <br /> */}
                <div className="input-group">
                    <input type={showPassword? "text" : "password"} className="form-control" placeholder="🔑Enter password" onChange={(e)=>setpassword(e.target.value)}/>
                    <span className="input-group-text"
                        style={{ cursor: "pointer" }} onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "🙈" : "👁️"}
                    </span>
                </div> <br />

                <input type="text" className="form-control" placeholder="📱Enter phone" onChange={(e)=>setpassword(e.target.value)}/>
            <button className="btn btn-info w-100">Signup</button> <br />
            </form> <br />
            <p>already have an account? <Link to="/signin">Signin</Link></p>
        </div>
        </div>
    )
}
export default Signup