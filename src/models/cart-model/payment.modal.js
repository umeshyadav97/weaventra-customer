import { API, NetworkManager } from "@local/network/core"

export const usePaymentModal = () => {
  const selectCard = async (record) => {
    const instance = NetworkManager(API.CART.SELECT_PAYMENT_LIST)
    const response = await instance.request(record)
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

  return { selectCard, placeOrder }
}
