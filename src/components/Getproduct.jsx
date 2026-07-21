import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useState, useEffect } from 'react'
import Carousel from './Carousel'
const Getproduct=()=>{
    let navigate = useNavigate()
    // declare the states for getting products 
    const [loading,setloading]=useState("")
    const[products,setproducts]=useState([])
    const[error,seterror]=useState([])
    // function to grtproducts 
    const getproducts = async ()=>{
        setloading("please wait...")
        try {
         const response= await axios.get("https://muchori.alwaysdata.net/api/getproducts") 
         setproducts(response.data)
         setloading("")
        } catch (error) {
            seterror(error.message)
            setloading("")
        }

    }
// call the function 
useEffect(()=>{ getproducts()},[])

// log to see if we have products
console.log (products);
// image path 
const imagepath="https://muchori.alwaysdata.net/static/images/"
    return(
<div className='row container-fluid'> 
    {/* carousel goes here  */}
    <Carousel/>
    <h1 className="text-danger text-center">available electronics</h1>
    {/* map products  */}
                {products.map(singleproduct=>(
                    
               

    <div className="col-md-3 mb-3 justify-content-center">
        <div className="card shadow p-2">                                                                                                                                                                                                                                                                              
            {/* image goes here */}
            <img src={imagepath+singleproduct.product_photo}alt="" height={270} />
            <div className='card-body'>
                <h5 className='text-info text-center'>{singleproduct.product_name}</h5>
                <p>{singleproduct.product_description.slice(0,70)}...</p> <br />
                <b className='text-warning'>kshs{singleproduct.PRODUCT_cost}</b> <br />
                <span className='badge bg-success align-center'>{singleproduct.product_category}</span> <br /> <br />
                <button className='btn btn-primary text-warning w-100'onClick={()=>navigate("/mpesa",{state:{singleproduct}})}>purchaseNow</button> <br />

                

            </div>

        </div>

    </div>
 ))}
</div>
    )
       
    
}

export default Getproduct