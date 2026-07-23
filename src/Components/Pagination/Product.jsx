import React from 'react'

// import useTable from './Pagination';
// import Footer from './Footer';

const Product=({productData})=> {
    // let isLoading=true;
//     const [products,setProducts]=useState([]);
//     // const [page,setPage]=useState(1);
//     // const [itemsPerPage, setItemsPerPage]=useState(10)
//     // const {slice,range}=useTable(data,page,rowsPerPage)
//  useEffect(()=>{
//     async function getData(){
//    await fetch('https://dummyjson.com/products')
//     .then((res)=>res.json())
//     .then((data)=>{
//         console.log('fetchhhhhhh',data.products);
//         setProducts(data.products||[])      
//         // isLoading=false;  
//     }

// )}

// getData()

//     // console.log(respond)
//  },[])

//  if(isLoading){
//     return<>
//     <h1>Loading....</h1>
//     </>
// }

//  const{slice,range}=useTable(products,page,rowsPerPage,data)
  return (
    <>
    
    <div className='h-full pt-8'>
   
      <table style={{width:'100%'}} className=' table-auto shadow-md border-spacing-2 border-separate rounded '>
        <thead>
            <tr>
                <th className='p-4'>Id</th>
                <th className='p-4'>Title</th>
                <th className='p-4'>Description</th>
                <th className='p-4'>Image</th>
                <th className='p-4'>Category</th>
                <th className='p-4'>Price</th>
                <th className='p-4'>Rating</th>
                <th className='p-4'>Reviews</th>
            </tr>
        </thead>
        <tbody>

            {
            //    products.filter((product)=>{
            //         return searchFunc===''
            //         ?product:product.includes(searchFunc)
            //     })
                
            productData.map((product)=>(
                   
                        <tr key={product.id}>
                            <td className='p-4'>{product.id}</td>
                            <td className='p-4'>{product.title}</td>
                            <td className='p-4'>{product.description}</td>
                            <td className='p-4'><img src={product.images}
                            style={{width:'50px', height:'50px'}}></img></td>
                            <td className='p-4'>{product.category}</td>
                            <td className='p-4'>{product.price}</td>
                            <td className='p-4'>{product.rating}</td>
                            <td className='p-4'>{product.reviews? product.reviews.map((review,index)=>(
                                <div key={index}>
                                    <p>Rating:{review.rating}</p>
                                    <p>Comment:{review.comment}</p>

                                </div>
                            )):"No Reviews"}</td>

                        </tr>
                   
                ))
            }
        </tbody>

      </table>
    </div>
   
    </>
  )
}

export default Product