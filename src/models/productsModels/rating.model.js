import { API } from "@local/network/core"
import networkManager from "@local/network/core/networkManager"

export const useRating = () => {
  const rating = async (ID) => {
    const instance = networkManager(API.PRODUCTS.GET_AVG_RATING_REVIEW)
    const response = await instance.request({}, [ID])
    if (response.success) {
      return response
    }
  }

  const fetchReview = async (ID, sort) => {
    const instance = networkManager(API.PRODUCTS.GET_CUSTOMER_REVIEW)
    const response = await instance.request({}, [ID], sort)
    if (response.success) {
      return response
    }
  }

  const fetchMoreReview = async (ID, sort) => {
    const instance = networkManager(API.PRODUCTS.GET_CUSTOMER_REVIEW)
    const response = await instance.request({}, [ID], sort)
    if (response.success) {
      return response
    }
  }

  return {
    rating,
    fetchReview,
    fetchMoreReview
  }
}
