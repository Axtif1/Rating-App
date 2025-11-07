import React, { useContext } from 'react'
import ListItems from './ListItems'
import ReviewContext from '../Context/ReviewContext'

const ListGroup = () => {

  const {reviews} = useContext(ReviewContext)

  return (
    <>
<div className='p-8 md: w-full '>

  <h1 className='text-2xl font-bold pb-4'>Reviews</h1>
{
  reviews.map(review => <ListItems key={review.id} review={review}/>)
}
    </div>
    
    </>
  )
}

export default ListGroup
