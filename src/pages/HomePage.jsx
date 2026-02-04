import { useSelector } from 'react-redux'
import SearchBar from '../components/SearchBar'
import Tab from '../components/Tab'
import ResultGrid from '../components/ResultGrid'

const HomePage = () => {
    const { query } = useSelector((store) => store.search)

    return (
        <div className='w-full h-full flex flex-col items-center gap-5'>
            <SearchBar />
            {query != '' ? <div className='flex flex-col items-center gap-5'>
                <Tab />
                <ResultGrid />
            </div> : ''}
        </div>
    )
}

export default HomePage
