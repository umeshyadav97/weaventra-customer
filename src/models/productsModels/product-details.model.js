import { API } from "@local/network/core"
import networkManager from "@local/network/core/networkManager"

export const useProductDetails = () => {
  const productDetail = async (ID) => {
    const instance = networkManager(API.PRODUCTS.PRODUCT_DETAILS)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  const handleSize = async (productId, size_id) => {
    let product = { ...API.PRODUCTS.PRODUCT }
    product.endpoint = `${product.endpoint}/${productId}/available/variants?size_id=${size_id}`
    const instance = networkManager(product)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  const handleVariant = async (productId, variant_id) => {
    let product = { ...API.PRODUCTS.PRODUCT }
    product.endpoint = `${product.endpoint}/${productId}/available/variants?variant_id=${variant_id}`
    const instance = networkManager(product)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  const handleSaveCart = async (payload) => {
    const instance = networkManager(API.PRODUCTS.SAVE_CART)
    const response = await instance.request(payload)
    if (response.success) {
      return response
    }
  }

  const checkItemInCart = async (variantId, sizeId) => {
    const instance = networkManager(API.PRODUCTS.CHECK_CART)
    const response = await instance.request({}, [variantId, sizeId])
    if (response.success) {
      return response
    }
  }

  return {
    productDetail,
    handleSize,
    handleVariant,
    handleSaveCart,
    checkItemInCart
  }
}
