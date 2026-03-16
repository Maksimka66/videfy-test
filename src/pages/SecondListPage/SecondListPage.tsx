import FilterInput from '../../components/FilterInput/FilterInput'
import PhotoArea from '../../components/PhotoArea/PhotoArea'
import SecondListGallery from '../../components/SecondListGallery/SecondListGallery'
import Tabs from '../../components/Tabs/Tabs'

import './SecondListPage.scss'

export default function SecondListPage() {
    return (
        <div className='second-list-page'>
            <div className='second-list-page__layout'>
                <Tabs />
                <FilterInput />
                <SecondListGallery />
            </div>
            <PhotoArea />
        </div>
    )
}

