import axios from "axios"
import { useState } from "react"

const Addproduct=()=>{
    // declare states here 
    const [productname,setproductName] =useState("")
    const [productcategory,setproductCategory]=useState("")
    const [productdescription,setproductDescription]=useState("")
    const [productcost,setproductCost]=useState("")
    const [productphoto,setproductPhoto]=useState("")
    // Function for posting data 
    const[loading,setLoading]=useState("")
    const[success,setsucces]=useState("")
    const[error,seterror]=useState("")
    // Funcrion to handle submit 
    const handlesubmit = async (e)=>{
        e.preventDefault()
        setLoading ("pleasewait.....")
    
    const formdata = new FormData ()
    formdata.append ("product_name",productname)
    formdata.append ("product_category",productcategory)
    formdata.append ("product_description",productdescription)
    formdata.append ("product_cost",productcost)
    formdata.append ("product_photo",productphoto)
    try {
        const response= await axios.post("https://muchori.alwaysdata.net/api/addproduct",formdata)
        setsucces (response.data.message)
        setLoading("")

    } catch (error) {
      seterror("smthng went wrong!")  
      setLoading("")
    }}



    return(
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-5">
                <form action="" onSubmit={handlesubmit}>
                    <h2>Upload products</h2>
                    {/* Bind the states herer  */}
                    <h3 className='text-warning'>{loading}</h3>
                    <h3 className='text-success'>{success}</h3>
                    <h3 className='text-danger'>{error}</h3>

                    <input type="text" className="form-control" required placeholder="Enter product name" onChange={(e)=>setproductName(e.target.value)}/> <br />
                    <input type="text" className="form-control" placeholder="🫙Enter product category" required onChange={(e)=>setproductCategory(e.target.value)}/> <br />
                    <input type="text" className="form-control" placeholder="Describe your product" required onChange={(e)=>setproductDescription(e.target.value)}/> <br />
                    <input type="number" className="form-control" placeholder="💸product cost" required onChange={(e)=>setproductCost(e.target.value)}/> <br />

                    <h4 className="text-center">Browse/upload product image</h4>
                    <input type="file" className="form-control" placeholder="" required accept="image/*"onChange={(e)=>setproductPhoto(e.target.files[0])}/> <br />
                    <button className="btn btn-info align-center">Upload product</button>
                </form>


            </div>

        </div>
    )
}
export default Addproduct