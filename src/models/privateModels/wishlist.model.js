import { NetworkManager, API } from "@local/network/core"

export const useWishlistModel = () => {
  const wishlistProduct = async (filter) => {
    const instance = NetworkManager(API.HEADER.WISHLIST)
    const response = await instance.request({}, filter)
    return response
  }

  const removeWishlist = async (ID) => {
    const instance = NetworkManager(API.HEADER.WISHLIST_REMOVE)
    const response = await instance.request({}, [ID])
    return response
  }

  return {
    wishlistProduct,
    removeWishlist
  }
}
