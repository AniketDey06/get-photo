import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tab = () => {
    const tabs = ['photos', 'videos', 'gifs']
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)

    return (
        <div className='flex gap-4'>
            {tabs.map((tab, idx) => {
                return <button
                    key={idx}
                    className={`${(activeTab == tab ? 'bg-blue-600' : 'bg-gray-500')} transition px-5 py-2 rounded uppercase cursor-pointer active:scale-95`}
                    onClick={() => {
                        dispatch(setActiveTabs(tab))
                    }}
                >
                    {tab}
                </button>
            })}
        </div>
    )
}

export default Tab
