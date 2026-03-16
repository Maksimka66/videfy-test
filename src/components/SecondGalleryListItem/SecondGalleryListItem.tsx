import { useEffect } from 'react'
import { useDrag } from 'react-dnd'
import { getEmptyImage } from 'react-dnd-html5-backend'

import './SecondGalleryListItem.scss'

export default function SecondGalleryListItem({ picture }) {
    const [{ isDragging, elem }, dragRef, preview] = useDrag({
        type: 'pictures',
        item: picture,
        collect(monitor) {
            return {
                isDragging: monitor.isDragging(),
                elem: monitor.getItem()
            }
        }
    })

    useEffect(() => {
        preview(getEmptyImage(), { captureDraggingState: true })
    }, [preview])

    return (
        <>
            <div className='second-gallery-list__content-layout'>
                {!picture || picture.id === 0 ? (
                    <div
                        className='second-gallery-list__content-layout--no-content'
                        ref={dragRef}
                    ></div>
                ) : (
                    <img
                        src={picture.src}
                        alt={picture.description}
                        className={`second-gallery-list__img ${
                            isDragging ? 'second-gallery-list__img--dragging' : ''
                        }`}
                        ref={dragRef}
                    />
                )}
                <span className='second-gallery-list__text'>{picture.description}</span>
            </div>
        </>
    )
}

