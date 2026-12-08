import { API, NetworkManager } from "@local/network/core"

export const useFilterModel = () => {
  const category = async () => {
    const instance = NetworkManager(API.COMMON.PARENT_CATEGORIES)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  const subCategory = async (values) => {
    let cat = values
    let instance
    let response
    if (cat === "all") {
      instance = NetworkManager(API.COMMON.SUB_CATEGORIES)
      response = await instance.request()
    } else {
      instance = NetworkManager(API.COMMON.IN_USE_ENTITY)
      response = await instance.request({}, [cat, "used", "sub-category"])
    }
    if (response.success) {
      return response
    }
  }

  const sizes = async (values) => {
    let cat = values
    let instance
    let response
    if (cat === "all") {
      instance = NetworkManager(API.COMMON.SIZES)
      response = await instance.request()
    } else {
      instance = NetworkManager(API.COMMON.IN_USE_ENTITY)
      response = await instance.request({}, [cat, "used", "size"])
    }
    if (response.success) {
      return response
    }
  }

  const colors = async (values) => {
    let cat = values
    let instance
    let response
    if (cat === "all") {
      instance = NetworkManager(API.COMMON.COLORS)
      response = await instance.request()
    } else {
      instance = NetworkManager(API.COMMON.IN_USE_ENTITY)
      response = await instance.request({}, [cat, "used", "colour"])
    }
    if (response.success) {
      return response
    }
  }

  return {
    category,
    subCategory,
    sizes,
    colors
  }
}
