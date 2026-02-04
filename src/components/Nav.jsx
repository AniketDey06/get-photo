import React from 'react'
import {Link} from 'react-router-dom'

const Nav = () => {
    return (
        <div className='w-full flex justify-around items-center bg-emerald-800 p-4'>
            <Link to='/' className='font-bold text-2xl'>Get Photo</Link>
            <div className='flex gap-5 text-lg'>
                <Link to='/'>Search</Link>
                <Link to='/collection'>Collection</Link>
            </div>
        </div>
    )
}

export default Nav