import type { PreviewProps } from '../../interfaces/firstGallery'
import DotsIcon from '../icons/DotsIcon/DotsIcon'

import './PreviewsItem.scss'

export default function PreviewsItem({ src, description, scene, text }: PreviewProps) {
    return (
        <>
            <DotsIcon />
            <img src={src} alt={description} />
            <div className='item-layout'>
                <span className='item-layout__scene'>{scene}</span>
                <span className='item-layout__text'>{text}</span>
            </div>
        </>
    )
}

