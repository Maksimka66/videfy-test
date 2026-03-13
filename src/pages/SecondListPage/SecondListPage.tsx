import FilterInput from '../../components/FilterInput/FilterInput'
import SecondListGallery from '../../components/SecondListGallery/SecondListGallery'
import Tabs from '../../components/Tabs/Tabs'

import './SecondListPage.scss'

export default function SecondListPage() {
    return (
        <div className='second-list-page'>
            <Tabs />
            <FilterInput />
            <SecondListGallery />
        </div>
    )
}

