/**
 * Favorite CRUD against backend manager endpoints.
 */
import { postWithAuth, getWithAuth } from '@/utils/apiCatalog.js'
import { API } from '@/utils/constants.js'

export async function addFavoriteApi({ chapter, verse }) {
    return postWithAuth(API.ADD_FAVORITE, {
        data: { data: `${Number(chapter)}.${Number(verse)}` }
    })
}

export async function removeFavoriteApi(chapter, verse) {
    return postWithAuth(API.REMOVE_FAVORITE, {
        data: { data: `${Number(chapter)}.${Number(verse)}` }
    })
}

export async function getFavoritesApi() {
  const data = await getWithAuth(API.GET_FAVORITES)
  return Array.isArray(data.message) ? data.message : data || []
}