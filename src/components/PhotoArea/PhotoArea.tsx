import type { Ref } from 'react'
import { useDrop } from 'react-dnd'
import { useDispatch, useSelector } from 'react-redux'
import EmptyStateIcon from '../icons/EmptyStateIcon/EmptyStateIcon'
import { selectCurrentPhoto, setCurrentPhoto } from '../../store/slice'

import './PhotoArea.scss'

type PictureItem = {
    src: string
    description: string
}

export default function PhotoArea() {
    const dispatch = useDispatch()

    const [{ elem, isDropping }, dropRef] = useDrop<
        PictureItem,
        void,
        { elem: PictureItem | null; isDropping: boolean }
    >({
        accept: 'pictures',
        drop(data: PictureItem) {
            dispatch(setCurrentPhoto(data))
        },
        collect(monitor) {
            return {
                isDropping: monitor.canDrop() && monitor.isOver({ shallow: true }),
                elem: monitor.getItem() as PictureItem | null
            }
        }
    })

    const mainPhoto = useSelector(selectCurrentPhoto) as PictureItem | null

    return (
        <div className='photo-area' ref={dropRef as unknown as Ref<HTMLDivElement>}>
            {elem && isDropping && (
                <div className='photo-area__hover-preview'>
                    <img
                        src={elem.src}
                        alt={elem.description}
                        className='photo-area__hover-preview-img'
                    />
                </div>
            )}

            {mainPhoto ? (
                <div className='photo-area__layout'>
                    <img
                        key={mainPhoto.src}
                        className='photo photo--enter'
                        src={mainPhoto.src}
                        alt={mainPhoto.description}
                    />
                </div>
            ) : (
                <div className='photo-area__empty-layout'>
                    <EmptyStateIcon />
                    <div className='photo-area__empty-layout-text'>
                        <span className='photo-area__empty-text'>Move anything</span>
                        <span className='photo-area__empty-description'>
                            Lorem ipsum nibh eget auctor vel at non l ectus et diam sed pretium
                            faucibus in.
                        </span>
                    </div>
                </div>
            )}
        </div>
    )
}

