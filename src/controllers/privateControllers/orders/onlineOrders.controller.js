import { Toast } from "@local/helpers/toasts/toastHelper"
import { useOrderModel } from "@local/models/privateModels/order.model"
import { useMediaQuery } from "@mui/material"
import { useState } from "react"

const useOnlineOrdersController = () => {
  const PAGE_SIZE = 10
  const mobileScreen = useMediaQuery("(max-width:600px)")
  const mdScreen = useMediaQuery("(max-width:960px)")
  const [loading, setLoading] = useState(false)
  const [record, setRecord] = useState([])
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)
  const filter = {
    page: page,
    page_size: PAGE_SIZE
  }

  const model = useOrderModel()

  const fetchOrders = async () => {
    setLoading(true)
    const response = await model.fetchOrder(filter)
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
    const response = await model.fetchOrder(filter)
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

  const getStatusColor = (key) => {
    switch (key) {
      case "PENDING":
        return "#FFF0C1"
      case "ACCEPTED":
        return "#FFD5CD"
      case "IN_PROGRESS":
        return "#F6C87A"
      case "SHIPPED":
        return "#F9D89C"
      case "DELIVERED":
        return "#C6EBC9"
      case "CANCELLED":
      case "REJECTED":
        return "#FFAAA5"
      case "REFUND":
        return "#DFE7F5"
      case "COMPLETED":
        return "#E5F8F2"
      default:
        return "#FFF0C1"
    }
  }

  const getColor = (key) => {
    switch (key) {
      case "PENDING":
      case "IN_PROGRESS":
      case "SHIPPED":
        return "#D18F2C"
      case "COMPLETED":
      case "DELIVERED":
        return "#01BF81"
      case "REFUND":
        return "#708099"
      case "CANCELLED":
      case "REJECTED":
        return "#F36666"
      default:
        return "#D18F2C"
    }
  }

  return {
    loading,
    record,
    fetchOrders,
    fetchMoreData,
    hasMore,
    mobileScreen,
    mdScreen,
    getStatusColor,
    getColor
  }
}

export default useOnlineOrdersController
