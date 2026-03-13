import type { PreviewProps, PreviewsListProps } from '../../interfaces/firstGallery'
import RightArrowIcon from '../icons/RightArrowIcon/RightArrowIcon'
import PreviewsItem from '../FirstGalleryPreviewsItem/PreviewsItem'

import './PreviewsList.scss'

export default function PreviewsList({ previews }: PreviewsListProps) {
    return (
        <div className='pictures-layout'>
            <ul className='pictures-list'>
                {previews.map((item: PreviewProps) => (
                    <li key={item.id} className='pictures-list__item'>
                        <PreviewsItem
                            description={item.description}
                            scene={item.scene}
                            text={item.text}
                            src={item.src}
                        />
                    </li>
                ))}
            </ul>
            <button className='pictures-layout__button'>
                <RightArrowIcon />
            </button>
        </div>
    )
}

