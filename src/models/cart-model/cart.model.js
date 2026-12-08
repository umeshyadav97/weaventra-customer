import { API, NetworkManager } from "@local/network/core"

export const useCartListing = () => {
  const cartList = async () => {
    const instance = NetworkManager(API.CART.CART_LIST)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  const savedAddress = async () => {
    const page_size = 100
    const instance = NetworkManager(API.CART.SAVED_ADDRESS)
    const response = await instance.request({}, page_size)
    if (response.success) {
      return response
    }
  }

  const deleteAddress = async (id) => {
    const instance = NetworkManager(API.CART.DELETE_ADDRESS)
    const response = await instance.request({}, [id])
    if (response.success) {
      return response
    }
  }

  const quantityUpdate = async (ID, payload) => {
    const instance = NetworkManager(API.CART.EDIT_CART)
    const response = await instance.request(payload, [ID])
    if (response.success) {
      return response
    }
  }

  const deleteItem = async (ID) => {
    const instance = NetworkManager(API.CART.DELETE_CART)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  const shippingFee = async (payload, customHeader) => {
    const instance = NetworkManager(API.CART.SHIPPING_COST)
    let response
    if (customHeader) {
      response = await instance.request(payload, [customHeader])
    } else {
      response = await instance.request(payload)
    }
    if (response.success) {
      return response
    }
  }

  const calculateTax = async (payload) => {
    const instance = NetworkManager(API.CART.CALCULATE_TAX)
    const response = await instance.request(payload)
    if (response.success) {
      return response
    }
  }

  const proccedToCheckout = async () => {
    const instance = NetworkManager(API.CART.INVENTORY_CHECK)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  return {
    cartList,
    savedAddress,
    deleteAddress,
    quantityUpdate,
    deleteItem,
    shippingFee,
    calculateTax,
    proccedToCheckout
  }
}
