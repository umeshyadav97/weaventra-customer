import { NetworkManager, API } from "@local/network/core"

export const usePassWordModel = () => {
  const updatePassword = async (payload) => {
    const instance = NetworkManager(API.PROFILE.CHANGE_PASSWORD)
    const response = await instance.request(payload)
    return response
  }

  return {
    updatePassword
  }
}
