import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionsPage = () => {
  const collection = useSelector(state => state.collection.items)
  const dispatch = useDispatch()

  const clearAllCollection = () => {
    dispatch(clearCollection())
    dispatch(removeTost())
  }

  return (
    <div className='w-full px-6 flex flex-col gap-6'>
      {collection.length !== 0 ?
        <div className='flex items-center justify-between'>
          <div className='flex items-end gap-4'>
            <h2 className='text-2xl font-bold border-b-2'>Your Collection</h2>
            <p>Total items: {collection.length}</p>
          </div>

          <button className='active:scale-95 transition bg-red-600 px-4 py-2 rounded-lg cursor-pointer' onClick={() => {
            clearAllCollection()
          }}>Clear Collection</button>
        </div>
        :
        <h1 className='text-4xl text-center my-4'>
          Collection is Empty!
        </h1>
      }

      <div className=' flex flex-wrap justify-start gap-5'>
        {collection.map((item, idx) => {
          return <div key={idx}>
            <CollectionCard item={item} />
          </div>
        })}
      </div>
    </div>

  )
}

export default CollectionsPage
