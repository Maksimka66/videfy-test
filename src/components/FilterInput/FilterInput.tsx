import SearchIcon from '../icons/SearchIcon/SearchIcon'

import './FileInput.scss'

export default function FilterInput() {
    return (
        <div className='filter'>
            <SearchIcon className='filter__icon' />
            <input type='text' className='filter__field' placeholder='Search' />
        </div>
    )
}

