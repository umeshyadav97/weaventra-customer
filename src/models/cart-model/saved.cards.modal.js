import { API, NetworkManager } from "@local/network/core"

export const useCardsModal = () => {
  const savedCard = async (record) => {
    const instance = NetworkManager(API.CART.PAYMENT_LIST)
    const response = await instance.request(record)
    if (response.success) {
      return response
    }
  }

  const deleteCard = async (ID) => {
    const instance = NetworkManager(API.CART.REMOVE_PAYMENT_METHOD)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }
  const placeOrder = async (payload) => {
    const instance = NetworkManager(API.CART.CONFIRM_METHOD)
    const response = await instance.request(payload)
    if (response.success) {
      return response
    }
  }

  return { savedCard, deleteCard, placeOrder }
}
