export interface PreviewProps {
    id?: number
    src: string
    description: string
    scene: string
    text: string
}

export interface PreviewsListProps {
    previews: PreviewProps[]
}

export interface PhotoProps {
    id?: number
    src: string
    description: string
}

export interface PhotosListProps {
    photos: PhotoProps[]
}

