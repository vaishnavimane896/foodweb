import React, { useState } from 'react'
import Sdata from './Sdata'
import "./Gallary.css";

const Gallary = () => {

 const [items,setItems] = useState(Sdata);
 const filterItem = (categItem)=>{
    const updatedItems =Sdata.filter((curElem)=>{
        return curElem.category === categItem;

    })
    setItems(updatedItems);
 }




    
  return (
    <>
    <h1 className='mt-5 text-center main-heading'>Order your faveourite Dish</h1>
    <hr />

    <div className='menu-tab container'>
       <div className='menu-tab d-flex justify-content-around'>
        <button className='btn btn-warning' onClick={()=> filterItem('breakfast')}    >Breakfast</button>
        <button className='btn btn-warning'  onClick={()=> filterItem('lunch')}    >Lunch</button>
        <button className='btn btn-warning' onClick={()=> filterItem('evening')}  >Evening</button>
        <button className='btn btn-warning' onClick={()=> filterItem('dinner')}   >Dinner</button>
        <button className='btn btn-warning'  onClick={()=> setItems(Sdata)}  >All</button>

       </div>

    </div>
<div  className='menu-item container-fluid mt-5'>
    <div className='row'>
        <div className='col-11 mx-auto'>
            <div className='row my-5'>

            {
                items.map((elem)=>{
                   const {id,name,image,description,price} = elem;

                   return(
                     <div className='item1 col-12 col-md-6 col-lg-6 col-xl-4 my-5 ' key={id}>
                    <div className='row item-inside'>
                        <div className='col-12 col-md-12 col-lg-4 img-div'>
                           <img src={image} alt={name}  className='img-fluid'/>
                        </div>

                        <div className='col-12 col-md-12 col-lg-8'>
                            <div className='main-title pt-4 pb-3'>
                                <h1>{name}</h1>
                                <p>{description}</p>

                            </div>
                            <div className='menu-price'>
                                <div className='price-menu-devide  d-flex justify-content-between '>
                                   <h2>price :{price}</h2>
                                   <a href='#'>
                                    <button className='btn btn-primary'>order now</button>

                                   </a>
                                </div>
                                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, iure.</p>

                            </div>

                        </div>



                    </div>

                </div>



                   )
                })
            }


               

            </div>

        </div>

    </div>


</div>


       
    </>
    
  )
}

export default Gallary