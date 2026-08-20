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
    // state goes here 
    const [search,setsearch]=useState("")
    // add state 
    const [visibleCount, setVisibleCount] = useState(8);
    const [category,setcategory]=useState("All")
    // get categories from the products
    const categories =[
        "All",
        ...new Set(products.map((item)=>item.product_category))
    ];

    // filter logins goes here 
    const filtered_products=products.filter((item)=>{
        const matchessearch =
            item.product_name.toLowerCase().includes(search.toLowerCase())||
            item.product_description.toLowerCase().includes(search.toLowerCase())
    ;
    const matchesCategory =
        category==="All" ||
        item.product_category === category;
    return matchessearch&&matchesCategory;});
    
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
useEffect(()=>{ getproducts()},[]);
// log to see if we have products
console.log (products);
// image path 
const imagepath="https://muchori.alwaysdata.net/static/images/"
return(
    <div className='row container-fluid'> 
    {/* carousel goes here  */}
    <Carousel/>
    <h1 className="text-danger text-center">available electronics</h1>
    <h3 className='text-warning'>{loading}</h3>
    <h3 className='text-danger'>{error}</h3>
    
    <div className="row">
        {/* searchbar goes here */}
        <div className="row justify-content-center mt-3 mb-3">
            <input type="search" className='form-control w-50' placeholder='search products' value={search} onChange={(e)=>setsearch(e.target.value)}
            />
        </div>
    </div>
    <div className="text-center mb-4">
        {categories.map((ITEM)=> (
            <button
            key={ITEM} 
            className='btn btn-outline-success me-2 mb-2'
            onClick={()=> setcategory(ITEM)}
            >
                {ITEM}
            </button>
        ))}
    </div>
    <h5 className="text-center text-primary mb-4"> 
        selected category:{category}
    </h5>



    

    
    {/* map products  */}
                {filtered_products.slice(0,visibleCount).map(singleproduct=>(
                    
                    
                    
                    
                    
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
 {/* loadmore button goes here  */}
 {visibleCount < filtered_products.length && (
    <div className="text-center mt-4">
        <button className="btn btn-primary" onClick={() => setVisibleCount(visibleCount + 8)}>
            Load More
        </button>
    </div>
 )}
 </div>

 
    )
       
    
}

export default Getproduct