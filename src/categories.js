import topsjpg from './assets/tops.jpg';
import outerwearjpg from './assets/outerwear.jpg';
import dressesjpg from './assets/dresses.jpg';
import bottomsjpg from './assets/bottoms.jpg';
import shoesjpg from './assets/shoes.jpg';
import bagsjpg from './assets/bags.jpg';
import accessoriesjpg from './assets/accessories.jpg';
import essentialsjpg from './assets/essentials.jpg';

export const CATEGORIES = [
    {
        id: 'tops', name: 'Tops',
        types: ['blouse', 't-shirt', 'shirt', 'knitwear', 'bodysuit', 'vest'],
        filters: { sleeve: ['tank', 'full', 'half', 'sleeveless'] },
        //icon: 'M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 3-7 3-8 0z'
        icon: topsjpg
    },
    {
        id: 'outerwear', name: 'Outerwear',
        types: ['jacket', 'blazer'],
        filters: { length: ['crop', 'hip', 'long'] },
        //icon: 'M8 3L4 6v15h5l3-13 3 13h5V6l-4-3-4 5z'
        icon: outerwearjpg
    },
    {
        id: 'dresses', name: 'Dresses',
        types: ['dress', 'jumpsuit', 'co-ord'],
        filters: { length: ['mini', 'midi', 'maxi'] },
        //icon: 'M9 3v4l1 4-5 10h14l-5-10 1-4V3'
        icon: dressesjpg
    },
    {
        id: 'bottoms', name: 'Bottoms',
        types: ['trousers', 'jeans', 'shorts', 'skirt'],
        filters: {
            waist: ['low', 'mid', 'high'],
            fit: ['skinny', 'mom', 'balloon', 'straight', 'regular'],
        },
        //icon: 'M7 3h10l2 18h-5l-2-12-2 12H5z'
        icon: bottomsjpg
    },
    {
        id: 'shoes', name: 'Shoes',
        types: ['sneakers', 'sports shoes', 'sandals', 'heels', 'flats', 'boots'],
        filters: {},
        //icon: 'M3 9h5l3 4 8 2c2 .5 2 3 2 3H3z'
        icon: shoesjpg
    },
    {
        id: 'bags', name: 'Bags',
        types: [],
        filters: {},
        //icon: 'M5 9h14l1 11H4zM9 9V7a3 3 0 016 0v2'
        icon: bagsjpg
    },
    {
        id: 'accessories', name: 'Accessories',
        types: ['glasses', 'watch', 'jewellery', 'belt', 'scarf', 'hat/cap'],
        filters: {},
        //icon: 'M3 13a3.5 3.5 0 107 0 3.5 3.5 0 10-7 0M14 13a3.5 3.5 0 107 0 3.5 3.5 0 10-7 0M10 13q2-2 4 0'
        icon: accessoriesjpg
    },
    {
        id: 'essentials', name: 'Essentials',
        types: ['swimwear', 'homewear', 'lingerie', 'sportswear'],
        filters: {},
        //icon: 'M12 9V8a2.5 2.5 0 10-2.5-2.5M12 9L3 17h18z'
        icon: essentialsjpg
    },
]

// Order here = order shown: white, black, grey, cool, warm, multi
export const COLOURS = {
    white: '#ffffff',
    black: '#111111',
    grey: '#9a9a9a',
    blue: '#3b6ea8',
    green: '#4f7d5a',
    beige: '#d8c8ae',
    brown: '#7a5235',
    yellow: '#e6c34a',
    orange: '#e0782f',
    pink: '#e8a0b4',
    red: '#b8332f',
    burgundy: '#6d1f2f',
    multi: 'conic-gradient(red, yellow, green, blue, red)',
}

export const BRANDS = ['Zara', 'H&M', 'American Eagle', 'Cotton Cottage', 'Next', 'Mango', 'Westside']

export const NO_BRAND = ['shoes', 'bags', 'accessories']