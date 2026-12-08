import { NetworkManager, API } from "@local/network/core"
import { APIRouter } from "@local/network/core/httpHelper"

export const useOrderModel = () => {
  const fetchOrder = async (filter) => {
    const instance = NetworkManager(API.HEADER.ORDERS)
    const response = await instance.request({}, filter)
    return response
  }

  const fetchStoreOrder = async (filter) => {
    const instance = NetworkManager(API.HEADER.STORE_ORDERS)
    const response = await instance.request({}, filter)
    return response
  }

  const fetchStoreOrderDetails = async (ID) => {
    const instance = NetworkManager(API.ORDERS.STORE_ORDER_DETAIL)
    const response = await instance.request({}, [ID, "detail"])
    return response
  }

  const fetchRefund = async (ID) => {
    const instance = new NetworkManager(new APIRouter(`/store/${ID}/refund-summary`, "GET"))
    const resp = await instance.request()
    if (resp.success) {
      return resp
    }
  }

  const fetchOnlineOrderDetails = async (ID) => {
    const instance = NetworkManager(API.ORDERS.ONLINE_ORDER_DETAIL)
    const response = await instance.request({}, [ID])
    return response
  }

  const cancelOrder = async (ID, payload) => {
    const instance = NetworkManager(API.ORDERS.CANCEL_ORDER)
    const response = await instance.request(payload, [ID])
    return response
  }

  const fetchInvoice = async (ID) => {
    const instance = NetworkManager(API.ORDERS.DOWNLOAD_INVOICE)
    const response = await instance.request({}, [ID])
    return response
  }

  return {
    fetchOrder,
    fetchStoreOrder,
    fetchStoreOrderDetails,
    fetchRefund,
    fetchOnlineOrderDetails,
    fetchInvoice,
    cancelOrder
  }
}
