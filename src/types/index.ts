export interface Artwork {
    _id: string
    title: string
    artist: string
    category: 'audio' | 'visual' | 'audiovisual'
    price: number
    description: string
    fileUrl: string
    thumbnailUrl: string
}

export interface CartItem {
    artwork: Artwork
    quantity: number
}

export interface User {
    _id: string
    name: string
    email: string
}