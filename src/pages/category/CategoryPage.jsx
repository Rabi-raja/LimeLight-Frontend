import { useEffect, useState, useContext } from "react";
import {limelightContext} from '../../assets/Context.jsx'
import axios from 'axios'
import { Link } from "react-router-dom";


const CategoryPage =()=>
{
const {category, setCategory} = useContext(limelightContext)


useEffect (()=>
{
    axios.get('http://localhost:8000/api/v1/carpro/get-category')
    .then(response => 
    {
    setCategory(response.data.data)
    })


.catch(error =>
{
console.log("Error fetching category", error)
})
}, [])

return(

<div className="flex flex-col items-center gap-5">
    <h1 className="text-black text-3xl py-5 text-center font-extrabold my-5">Categories</h1>

    {category && category.length >0 ?
    (
        category.map ((items)=>
        (
<div className="" key= {items._id}>
<h1 className="text-3xl text-black font-bold uppercase m-3 p-5 text-center">{items.name}</h1>
<p className=" m-3 p-5 text-center">{items.description}</p>
<Link className="" to={`/get-products-by-category/${items._id}`}>View details</Link>

<div className="flex w-full justify-center items-center gap-4 ">
{items.images?.map((image, index)=>
(

<img  className="w-[17vw]"
key={index} 
src={`http://localhost:8000/uploads/${image}`} />
))}
</div>

     </div>   )
        )
    ) :
    <p>No category found</p>}
</div>

)
}


export default CategoryPage