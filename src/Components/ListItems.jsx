import React, { useContext } from 'react'
import ReviewContext from '../Context/ReviewContext'

const ListItems = ({review}) => {

  const {dispatch} = useContext(ReviewContext)

  const handleRemove = (id) => {
    dispatch({
      type : "REMOVE_REVIEW",
      payload : id
    })

  }

const handleEdit = (review) => {
  dispatch({
    type : "EDIT_REVIEW",
    payload : review
  })
} 


  return (
    <>
      <div className='p-6 relative shadow-lg mt-3'>
          <h1 className='text-2xl font-bold'>{review.rating}</h1>
          <h1 className='text-xl font-semibold'>{review.name}</h1>
          <p className="">{review.review}</p>
        <div className='absolute top-5 right-4'>
         <button onClick={() => handleEdit(review)} className='bg-yellow-500 p-1 mx-1 rounded-md hover:bg-yellow-600 cursor-pointer text-sm '>Edit</button>
        <button onClick={() =>handleRemove (review.id)} className='bg-red-500 p-1 mx-1 rounded-md hover:bg-red-600 cursor-pointer text-sm '>Delete</button>
          </div>
        </div>
    </>
  )
}

export default ListItems
