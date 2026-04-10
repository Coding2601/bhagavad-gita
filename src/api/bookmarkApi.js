/**
 * Bookmark CRUD against Django (or compatible) manager endpoints.
 */
import { postWithAuth, getWithAuth } from '@/utils/apiCatalog.js'
import { API } from '@/utils/constants.js'

export async function addBookmarkApi({ chapter, verse }) {
    return postWithAuth(API.ADD_BOOKMARK, {
        data: { data: `${Number(chapter)}.${Number(verse)}` },
    })
}

export async function removeBookmarkApi(chapter, verse) {
    return postWithAuth(API.REMOVE_BOOKMARK, {
        data: { data: `${Number(chapter)}.${Number(verse)}` }
    })
}

export async function getBookmarksApi() {
  const data = await getWithAuth(API.GET_BOOKMARKS)
  return Array.isArray(data.message) ? data.message : data || []
}