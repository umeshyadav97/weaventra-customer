import { API, NetworkManager } from "@local/network/core"
import { APIRouter } from "@local/network/core/httpHelper"

export const useAddAddress = () => {
  const savedAddress = async (record) => {
    const instance = NetworkManager(API.CART.ADD_ADDRESS)
    const response = await instance.request(record)
    if (response.success) {
      return response
    }
  }

  const getCountry = async () => {
    const instance = NetworkManager(API.COMMON.COUNTRY_LIST)
    const response = await instance.request()
    if (response.success) {
      return response
    }
  }

  const getState = async (ID) => {
    const instance = new NetworkManager(new APIRouter(`/${ID}/states/list`, "GET"))
    const resp = await instance.request()
    if (resp.success) {
      return resp
    }
  }

  const fetchAddress = async (ID) => {
    const instance = NetworkManager(API.CART.SAVED_ADDRESS)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  const editAddress = async (ID, record) => {
    const instance = NetworkManager(API.CART.EDIT_ADDRESS)
    const response = await instance.request(record, [ID])
    if (response.success) {
      return response
    }
  }

  return {
    savedAddress,
    getCountry,
    getState,
    fetchAddress,
    editAddress
  }
}
