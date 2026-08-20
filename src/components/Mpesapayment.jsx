 import axios from "axios"
 import React, { useState } from "react"
import { useLocation } from "react-router-dom"
 const Mpesapayment=()=>{
    const {singleproduct} =useLocation().state || {}
    // image path goes here
    const imagepath="https://muchori.alwaysdata.net/static/images/"
// declare the states here 
const[phone,setphone]=useState("")
const[loading,setLoading]=useState("")
const[success,setsucces]=useState("")
const[error,seterror]=useState("")
// function to handle submit 
const handlesubmit=async (e)=>{
    e.preventDefault()
    setLoading("please wait.....")
    const formdata=new FormData()
    formdata.append("phone",phone)
    formdata.append("amount",singleproduct.PRODUCT_cost)

    try {
        const response= await axios.post("https://muchori.alwaysdata.net/api/Mpesa",formdata)
        setsucces(response.data.message)
        setLoading("")
    } catch (error) {
        seterror("Something went wrong!")
        setLoading("")
        
    }

}


    return(
        <div className="row justify-content-center">
<div className="col-md-6 card shadow m-4 ml-2">
    {/* image goes here */}
    <img src={imagepath+singleproduct.product_photo}alt="" height={500}  />
    <h5>{singleproduct.product_name}</h5>
    <p>{singleproduct.product_description}</p>
    <b className="text warning">ksh{singleproduct.PRODUCT_cost}</b> <br />
    <span className="badge bg-success">{singleproduct.product_category}</span><br />
    <form action="" onSubmit={handlesubmit}>
        {/* Bind states here  */}
          <h3 className='text-warning'>{loading}</h3>
          <h3 className='text-success'>{success}</h3>
          <h3 className='text-danger'>{error}</h3>

        <input type="number" className="form-control" placeholder="Enter phone 254XXXXXXXX" onChange={(e)=>setphone(e.target.value)}/><br />
        <button className="btn btn-success text-warning">make payment</button>
    </form>
    </div>       
        </div>
    )
}
export default Mpesapayment