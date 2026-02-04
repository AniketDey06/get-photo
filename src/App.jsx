import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionsPage from './pages/CollectionsPage'
import Nav from './components/Nav'
import { ToastContainer } from 'react-toastify'
import SearchBar from './components/SearchBar'
// import Counter from './components/Counter'
// import { fetchPhotos, fetchVideos } from './api/mediaApi'


function App() {

  return (
    <div className='min-h-screen w-full bg-gray-950 text-white  flex flex-col items-center gap-5'>
      {/* <button className='px-6 py-3 rounded-lg border-2 border-amber-50' onClick={
        async () => {
          const res = await fetchPhotos('cat')
          console.log(res.results);
        }
      }>Get Photos</button>
      <button className='px-6 py-3 rounded-lg border-2 border-amber-50' onClick={
        async () => {
          const res = await fetchVideos('cat')
          console.log(res.videos);
        }
      }>Get Videos</button> */}
      <Nav />
      {/* <SearchBar /> */}
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/collection' element={<CollectionsPage />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}

export default App
