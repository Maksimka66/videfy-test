import { secondGalleryPreviews } from '../../photoData/secondGallery/previews'
import './SecondListGallery.scss'

export default function SecondListGallery() {
    return (
        <>
            <ul className='second-gallery-list'>
                <li key={0} className='second-gallery-list__item'>
                    <div className='second-gallery-list__item--none-layout'></div>
                    <span className='second-gallery-list__text'>None</span>
                </li>
                {secondGalleryPreviews.map((item) => (
                    <li key={item.id} className='second-gallery-list__item'>
                        <img src={item.src} alt={item.description} className='' />
                        <span className='second-gallery-list__text'>{item.description}</span>
                    </li>
                ))}
            </ul>
        </>
    )
}

