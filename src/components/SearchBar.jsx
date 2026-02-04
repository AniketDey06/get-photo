import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(setQuery(text))
        setText('')
    }

    return (
        <div className='w-full'>
            <form className='flex justify-center gap-2.5' onSubmit={(e) => {
                submitHandler(e)
            }}>
                <input
                    type='text'
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value)
                    }}
                    placeholder='Search anything..'
                    className='p-2 border rounded-lg outline-none w-1/2' />
                <button
                    className='bg-gray-200 text-black px-4 rounded-lg cursor-pointer active:scale-95 transition'>
                    Search
                </button>
            </form>
        </div>
    )
}

export default SearchBar
