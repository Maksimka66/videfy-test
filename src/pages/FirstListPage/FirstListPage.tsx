import FirstListContent from '../../components/FirstListContent/FirstListContent'
import FirstListGallery from '../../components/FirstListGallery/FirstListGallery'
import PreviewsList from '../../components/FirstGalleryPreviewsList/PreviewsList'
import { firstGallery } from '../../photoData/firstGallery/firstGallery'
import { firstGalleryPreviews } from '../../photoData/firstGallery/previews'

import './FirstListPage.scss'

export default function FirstListPage() {
    return (
        <div className='first-list-page'>
            <PreviewsList previews={firstGalleryPreviews} />
            <div className='first-list-page__layout'>
                <FirstListContent />
                <FirstListGallery photos={firstGallery} />
            </div>
        </div>
    )
}

