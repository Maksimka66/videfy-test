import { NavLink } from 'react-router-dom'
import FirstListGalleryItem from '../FirstListGalleryItem/FirstListGalleryItem'
import type { PhotoProps } from '../../interfaces/firstGallery'

import './FirstListGallery.scss'
import { firstGallery } from '../../photoData/firstGallery/firstGallery'

export default function FirstListGallery() {
    if (!firstGallery.length) {
        return
    }

    return (
        <div className='first-gallery'>
            <nav className='first-gallery__nav'>
                <NavLink to='' className='first-gallery__link'>
                    Image
                </NavLink>
                <NavLink to='' className='first-gallery__link'>
                    Video
                </NavLink>
            </nav>
            <ul className='first-gallery__photos-list'>
                {firstGallery.map((item: PhotoProps) => (
                    <li key={item.id}>
                        <FirstListGalleryItem description={item.description} src={item.src} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

