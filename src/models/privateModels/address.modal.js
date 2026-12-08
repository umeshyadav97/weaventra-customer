import { NetworkManager, API } from "@local/network/core"

export const useAddressModel = () => {
  const updateDefaultAddress = async (ID, payload) => {
    const instance = NetworkManager(API.PROFILE.DEFAULT_ADDRESS)
    const response = await instance.request(payload, [ID])
    return response
  }

  return {
    updateDefaultAddress
  }
}
