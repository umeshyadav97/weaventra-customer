import { API } from "@local/network/core"
import networkManager from "@local/network/core/networkManager"

export const useSimilarProduct = () => {
  const similarProduct = async (ID) => {
    const instance = networkManager(API.PRODUCTS.SIMILAR_PRODUCT_LISTING)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  return {
    similarProduct
  }
}
