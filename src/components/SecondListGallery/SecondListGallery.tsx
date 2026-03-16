import SecondGalleryListItem from '../SecondGalleryListItem/SecondGalleryListItem'
import { secondGalleryPreviews } from '../../photoData/secondGallery/previews'

import './SecondListGallery.scss'

export default function SecondListGallery() {
    return (
        <ul className='second-gallery-list'>
            {secondGalleryPreviews.map((item) => {
                return (
                    <li
                        key={item.id}
                        className={
                            item.id !== 0
                                ? 'second-gallery-list__item'
                                : 'second-gallery-list__item--no-content'
                        }
                    >
                        <SecondGalleryListItem picture={item} />
                    </li>
                )
            })}
        </ul>
    )
}

