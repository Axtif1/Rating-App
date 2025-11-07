import React, { useContext, useEffect, useState } from 'react'
import ReviewContext from '../Context/ReviewContext'

const Form = () => {

  const {edit , dispatch , reviews} = useContext(ReviewContext)

  const [rating , setRating] = useState("")
  const [name , setName] = useState("")
  const [review , setReview] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()


    !edit.isEdit ? 
    dispatch({
      type : "ADD_REVIEW",
      payload : {id: crypto.randomUUID() , rating : +rating , name , review}
    })
    
    :

    dispatch({
      type : "UPDATE_REVIEW",
      payload : {id : edit.review.id , rating , name , review }
    })

    setRating("")
    setName("")
    setReview("")

  }
  
  useEffect( () => {
    setRating(edit.review.rating)
    setName(edit.review.name)
    setReview(edit.review.review)
  }, [edit])

  // const total = reviews.filter(review => review.rating > 0 ).reduce((a , c) => a + c.rating , 0)

   
   const total=reviews.length;
  const avgRating = reviews.reduce((a,c)=>a+c.rating / reviews.length,0)
 



  return (
    <>
       <div className='p-8 w-full'>
      <div className='shadow-xl p-8'>
        <form onSubmit={handleSubmit} className='p-2 relative'>
        <h1 className='text-2xl font-bold pb-4'>Add Your Review</h1>
          <input onChange={e => setRating(e.target.value)} value={rating} type="number" min={"1"} max={"5"}  placeholder='Select Rating from 1-5 ' className='w-full my-2 border border-lg rounded-md p-2 '/>
          <input onChange={e => setName(e.target.value)} value={name} type="text" placeholder='Enter Your Name' className='w-full my-2 border border-lg rounded-md p-2' />
          <textarea onChange={e => setReview(e.target.value)} value={review} className='w-full my-2 border border-lg rounded-md pb-7 p-2' placeholder='Enter Your Review'></textarea>
          <button className='p-2 px-3 bg-emerald-500 rounded-md cursor-pointer hover:bg-emerald-600'>{edit.isEdit ? "Update" : "Submit"}</button>

          
        </form>
      </div>

      <div className=' shadow-lg p-8 my-8 '>
    <h1 className='text-lg font-bold'>Total Reviews : {total}</h1>
    <h1 className='my-2 text-lg font-bold'>Average Rating : {avgRating}</h1>
      </div>
      </div>
    </>
  )
}

export default Form
