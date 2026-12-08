import { API, NetworkManager } from "@local/network/core"

export const useCatProductListing = () => {
  {
    /*fetch list of products */
  }
  const products = async (ID) => {
    const instance = NetworkManager(API.PRODUCTS.CAT_PRODUCT_LISTING)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  {
    /*fetch list of products on scroll down */
  }
  const MoreProducts = async (ID, page) => {
    const pageNo = page + 1
    const instance = NetworkManager(API.PRODUCTS.CAT_PRODUCT_LISTING)
    const response = await instance.request({}, [ID], pageNo)
    if (response.success) {
      return response
    }
  }

  return {
    products,
    MoreProducts
  }
}
