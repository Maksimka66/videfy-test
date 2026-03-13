import type { PhotoProps } from '../../interfaces/firstGallery'

export default function FirstListGalleryItem({ src, description }: PhotoProps) {
    return (
        <>
            <img src={src} alt={description} />
        </>
    )
}

