import { NetworkManager, API } from "@local/network/core"

export const useProfileModel = () => {
  const fetchDetails = async () => {
    const instance = NetworkManager(API.PROFILE.PROFILE_DETAILS)
    const response = await instance.request()
    return response
  }

  const updateProfile = async (payload) => {
    const instance = NetworkManager(API.PROFILE.UPDATE_PROFILE)
    const response = await instance.request(payload)
    return response
  }

  const updatePhone = async (payload) => {
    const instance = NetworkManager(API.PROFILE.UPDATE_PHONE)
    const response = await instance.request(payload)
    return response
  }

  const sendOTP = async (payload) => {
    const instance = NetworkManager(API.PROFILE.SEND_OTP)
    const response = await instance.request(payload)
    return response
  }

  const uploadMedia = async (payload) => {
    const instance = NetworkManager(API.MEDIA.UPLOAD)
    const response = await instance.request(payload)
    return response
  }

  const getMedia = async (payload) => {
    const instance = NetworkManager(API.MEDIA.GET_MEDIA)
    const response = await instance.request(payload)
    return response
  }

  return {
    fetchDetails,
    updateProfile,
    updatePhone,
    uploadMedia,
    sendOTP,
    getMedia
  }
}
