import {ref} from 'vue';
import type { Show,Cast } from '../types/showTypes.ts';

export const favoriteShows = ref<Show[]>([]);
export const favoriteCasts = ref<Cast[]>([]);

export function addInFavorites(item: Show|Cast , type: 'show' | 'cast') {
    if( type ==='show'){
        if( !AlreadyExists(item.id, favoriteShows) )
            favoriteShows.value.push(item as Show);
        console.log(favoriteShows.value);
    }
    else if( type === 'cast'){
        if( !AlreadyExists(item.id, favoriteCasts) )
            favoriteCasts.value.push(item as Cast);
        console.log(favoriteCasts.value);
    }
}
export function removeFromFavorites(item: Show|Cast , type: 'show' | 'cast') {
    if(type ==='show'){
        favoriteShows.value = favoriteShows.value.filter(show => show.id !== item.id);
    }
    else if(type === 'cast'){
        favoriteCasts.value = favoriteCasts.value.filter(cast => cast.id !== item.id);
    }
}
function AlreadyExists(id: number, list: typeof favoriteShows | typeof favoriteCasts): boolean {
    return list.value.some(item => item.id === id);
}