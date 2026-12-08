import { Toast } from "@local/helpers/toasts/toastHelper"
import { useRating } from "@local/models/productsModels/rating.model"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useState } from "react"

const useRatingController = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const [customerReview, setCustomerReview] = useState({})
  const [reviewAdded, setReviewAdded] = useState(false)
  const [sortValue, setSortValue] = useState(0)
  const [allReview, setAllReview] = useState([])
  const [loading, setLoading] = useState(true)
  const [count, setCount] = useState(0)
  const [totalProducts, setTotalProducts] = useState("")
  const [nextPage, setNextPage] = useState("")
  const [hasMore, setHasMore] = useState(true)
  const [updating, setUpdating] = useState(false)

  const prm = useRating()

  const fetchCustomerReview = async (id) => {
    try {
      const resp = await prm.rating(id)
      if (resp.success) {
        setCustomerReview(resp.data)
      }
    } catch (e) {
      if (e?.data?.error) {
        if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
          Toast.error(e.data.error.message[0])
        }
      }
    }
  }

  const fetchAllReview = async (productId) => {
    const sortByRating = sortValue === 0 ? "" : `rating=${sortValue}`
    try {
      const resp = await prm.fetchReview(productId, sortByRating)
      if (resp.success) {
        setLoading(false)
        setCount(resp.data.count)
        setAllReview(resp.data.results || [])
        setTotalProducts(resp.data.count || 0)
        setNextPage(resp.data.next ? resp.data.next : null)
        if (resp.data.next == null) {
          setHasMore(false)
        } else if (resp.data.next !== null) {
          setHasMore(true)
        }
      }
    } catch (e) {
      if (e?.data?.error) {
        if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
          Toast.error(e.data.error.message[0])
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const fetchMoreReviewData = async () => {
    if (!updating && nextPage !== null) {
      try {
        setUpdating(true)
        let sortByRating = sortValue === 0 ? "" : `&rating=${sortValue}`
        let endPoint1 = nextPage ? nextPage : ""
        let endPoint2 = endPoint1.slice(0, 4) + "s" + endPoint1.slice(4) + `${sortByRating}`
        const resp = await prm.fetchMoreReview(endPoint2, sortByRating)
        // const resp = await API.get(endPoint2, isLoggedIn ? true : false);
        if (resp.success) {
          let resData = [...allReview, ...resp.data.results]
          if (resp.data.next == null) {
            setHasMore(false)
          } else if (resp.data.next !== null) {
            setHasMore(true)
          }
          if (resData.length === totalProducts) {
            setHasMore(false)
          } else if (resData.length !== totalProducts) {
            setHasMore(true)
          }

          setAllReview(resData)
          setTotalProducts(resp.data.count)
          setNextPage(resp.data.next ? resp.data.next : null)
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || "")
      } finally {
        setUpdating(false)
      }
    }
  }

  return {
    fetchCustomerReview,
    setReviewAdded,
    customerReview,
    isLoggedIn,
    reviewAdded,
    sortValue,
    allReview,
    loading,
    count,
    hasMore,
    totalProducts,
    fetchMoreReviewData,
    fetchAllReview,
    setSortValue
  }
}

export default useRatingController
