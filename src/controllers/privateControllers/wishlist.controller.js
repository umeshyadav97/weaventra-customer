import { Toast } from "@local/helpers/toasts/toastHelper"
import { useWishlistModel } from "@local/models/privateModels/wishlist.model"
import { useState } from "react"
import { UserState } from "@local/redux/dispatcher/UserState"

const useWishlistController = () => {
  const PAGE_SIZE = 6
  const [loading, setLoading] = useState(false)
  const [record, setRecord] = useState([])
  const [total, setTotal] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [page, setPage] = useState(1)
  const filter = {
    page: page,
    page_size: PAGE_SIZE
  }
  const [imgLoading, setImgLoading] = useState(true)

  const model = useWishlistModel()

  const fetchWishlistProduct = async () => {
    setLoading(true)
    const response = await model.wishlistProduct(filter)
    setLoading(false)
    if (response.success) {
      setRecord(response.data.results)
      setTotal(response.data.count)
      setPage(1)
      UserState.wishlist_count(response.data.count || 0)
      if (response.data.next !== null) {
        setHasMore(true)
      } else {
        setHasMore(false)
      }
    } else {
      if (response.data?.error) {
        const message = response.data.error.message
        if (Array.isArray(message) && message.length > 0) {
          Toast.error(message[0])
        } else if (typeof message === "string" && message) {
          Toast.error(message)
        } else {
          Toast.error("Error occurs while fetching wishlist product")
        }
      } else {
        Toast.error("Error occurs while fetching wishlist product")
      }
    }
  }

  const fetchMoreData = async () => {
    setLoading(true)
    const response = await model.wishlistProduct(filter)
    setLoading(false)
    if (response.success) {
      const temp = response.data
      if (!temp.count) {
        setHasMore(false)
        return
      }
      setPage((prevPage) => prevPage + 1)
      setRecord([...record, ...temp.results])
      if (temp.results.length < PAGE_SIZE) {
        setHasMore(false)
      }
    } else {
      if (response.data?.error) {
        const message = response.data.error.message
        if (Array.isArray(message) && message.length > 0) {
          Toast.error(message[0])
        } else if (typeof message === "string" && message) {
          Toast.error(message)
        } else {
          Toast.error("Error occurs while fetching wishlist product")
        }
      } else {
        Toast.error("Error occurs while fetching wishlist product")
      }
    }
  }

  const removeWishlistProduct = async (ID) => {
    if (!deleting) {
      setDeleting(true)
      const response = await model.removeWishlist(ID)
      setLoading(false)
      if (response.success) {
        const msg = response.data.message
        Toast.success(msg || "Item removed from wishlist")
        fetchWishlistProduct()
        window.scrollTo(0, 0)
      } else {
        if (response.data?.error) {
          const message = response.data.error.message
          if (
            Array.isArray(message) &&
            message.length > 0
          ) {
            Toast.error(message[0])
          } else if (typeof message === "string" && message) {
            Toast.error(message)
          } else {
            Toast.error("Error removing item from wishlist. Try again")
          }
        } else {
          Toast.error("Error removing item from wishlist. Try again")
        }
        setDeleting(false)
      }
      setDeleting(false)
    }
  }

  const handleDeleteItem = (e, onDelete) => {
    e.stopPropagation()
    onDelete()
  }

  return {
    loading,
    record,
    total,
    hasMore,
    fetchWishlistProduct,
    fetchMoreData,
    removeWishlistProduct,
    imgLoading,
    setImgLoading,
    handleDeleteItem
  }
}

export default useWishlistController
