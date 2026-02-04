import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedTost } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {
    const dispatch = useDispatch()

    const addToCollection = (item) => {
        dispatch(addCollection(item))
        dispatch(addedTost())
    }

    return (
        <div className='w-[18vw] h-80 relative bg-white rounded overflow-hidden'>
            <a href={item.url} target='_blank' className='h-full'>
                {item.type == 'photo' ? <img className='h-full w-full object-cover object-center' src={item.src} /> : ''}
                {item.type == 'video' ? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video> : ''}
            </a>
            <div className='flex justify-between items-end w-full p-4 absolute bottom-0 text-white bg-gradient-to-t from-black to-gray-0'>
                <h1 className='capitalize'>{item.title}</h1>
                <button
                    onClick={() => {
                        addToCollection(item)
                    }}
                    className='z-10 bg-indigo-600 text-white rounded px-3 py-1 font-medium active:scale-95 cursor-pointer'>Save</button>
            </div>
        </div>
    )
}

export default ResultCard