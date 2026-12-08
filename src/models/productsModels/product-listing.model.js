import { removeComma } from "@local/helpers/textUtils"
import { API, NetworkManager } from "@local/network/core"

export const useProductListing = () => {
  {
    /*fetch list of products */
  }
  const products = async (Filter, subCategoryId, sizeId, colorId, sortValue, activeTab) => {
    let sub_category = []
    let c_id = ``
    let size = ``
    subCategoryId?.forEach((cat) => {
      if (subCategoryId?.length > 0) {
        sub_category.push(`&sub_category=${cat}`)
      }
    })
    sub_category = removeComma(sub_category.toString())

    sizeId?.map((siz) => {
      if (sizeId?.length > 0) {
        size += `&size=${siz}`
      }
    })
    colorId?.map((col) => {
      if (colorId?.length > 0) {
        c_id += `&c_id=${col}`
      }
    })

    let product = { ...API.PRODUCTS.PRODUCT_LISTING }
    product.endpoint = `${product.endpoint}?page=${Filter?.page}&pagr_size=${
      Filter?.page_size
    }&start_price=${Filter?.start_price}&end_price=${Filter?.end_price}${
      subCategoryId?.length > 0 ? sub_category : ""
    }${colorId !== "" ? c_id : ""}${sizeId?.length > 0 ? size : ""}&sort_by=${sortValue}&${
      activeTab !== "all" ? `category=${activeTab}&` : ""
    }`
    const instance = NetworkManager(product)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  {
    /*fetch list of products on scroll down */
  }
  const MoreProducts = async (Filter, subCategoryId, sizeId, colorId, sortValue, activeTab) => {
    let sub_category = []
    let c_id = ``
    let size = ``
    subCategoryId?.forEach((cat) => {
      if (subCategoryId?.length > 0) {
        sub_category.push(`&sub_category=${cat}`)
      }
    })
    sub_category = removeComma(sub_category.toString())

    sizeId?.map((siz) => {
      if (sizeId?.length > 0) {
        size += `&size=${siz}`
      }
    })
    colorId?.map((col) => {
      if (colorId?.length > 0) {
        c_id += `&c_id=${col}`
      }
    })
    let page = Filter?.page ? Filter?.page + 1 : 1
    let page_size = Filter?.page_size ?? 12
    let product = { ...API.PRODUCTS.PRODUCT_LISTING }
    product.endpoint = `${product.endpoint}?page=${page}&pagr_size=${page_size}&start_price=${
      Filter?.start_price
    }&end_price=${Filter?.end_price}${subCategoryId?.length > 0 ? sub_category : ""}${
      colorId !== "" ? c_id : ""
    }${sizeId?.length > 0 ? size : ""}&sort_by=${sortValue}&${
      activeTab !== "all" ? `category=${activeTab}&` : ""
    }`
    const instance = NetworkManager(product)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  // Add product to wishlist

  const changeWishList = async (ID) => {
    const payload = { product: ID }
    const instance = NetworkManager(API.PRODUCTS.PRODUCT_WISHLIST)
    const response = await instance.request(payload)
    if (response.success) {
      return response
    }
  }

  // Remove product to wishlist

  const removeWishlist = async (ID) => {
    const instance = NetworkManager(API.PRODUCTS.REMOVE_WISHLIST)
    const response = await instance.request({}, [ID])
    return response
  }

  return {
    products,
    MoreProducts,
    changeWishList,
    removeWishlist
  }
}
