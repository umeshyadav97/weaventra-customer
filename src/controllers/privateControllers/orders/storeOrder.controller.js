import { Toast } from "@local/helpers/toasts/toastHelper"
import { useOrderModel } from "@local/models/privateModels/order.model"
import { useState } from "react"

const useStoreOrdersController = () => {
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [record, setRecord] = useState([])
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 5
  const filter = {
    page: page,
    page_size: PAGE_SIZE
  }

  const model = useOrderModel()

  const fetchStoreOrders = async () => {
    setLoading(true)
    const response = await model.fetchStoreOrder(filter)
    setLoading(false)
    if (response.success) {
      setRecord(response.data.results)
      setPage(1)
      if (response.data.next !== null) {
        setHasMore(true)
      } else {
        setHasMore(false)
      }
    } else {
      if (response?.data?.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Error occurs while fetching wishlist product")
      }
    }
  }

  const fetchMoreData = async () => {
    setLoading(true)
    const response = await model.fetchStoreOrder(filter)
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
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Error occurs while fetching wishlist product")
      }
    }
  }

  return {
    loading,
    record,
    fetchStoreOrders,
    fetchMoreData,
    hasMore
  }
}

export default useStoreOrdersController
