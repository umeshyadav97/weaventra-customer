import { Toast } from "@local/helpers/toasts/toastHelper"
import { useOrderModel } from "@local/models/privateModels/order.model"
import { useState } from "react"

const useStoreOrderDetailsController = () => {
  const [loading, setLoading] = useState(false)
  const [record, setRecord] = useState()
  const [refund, setRefund] = useState([])
  const [refundSummary, setRefundSummary] = useState(false)
  const [transactionSummary, setTransactionSummary] = useState(false)
  const [openRefund, setOpenRefund] = useState("")
  const [refundInfo, setRefundInfo] = useState()
  const [refundMode, setRefundMode] = useState()

  const model = useOrderModel()

  const handleRefundSummary = (refund, mode) => {
    setRefundSummary(true)
    setRefundInfo(refund)
    setRefundMode(mode)
  }

  const handleCloseRefundSummary = () => {
    setRefundSummary(false)
  }

  const handleTransactionSummary = () => {
    setTransactionSummary(true)
  }

  const handleCloseTransactionSummary = () => {
    setTransactionSummary(false)
  }

  const handleOpenRefund = (id) => {
    if (id === openRefund) {
      setOpenRefund("")
    } else {
      setOpenRefund(id)
    }
  }

  const fetchRefundDetails = async (ID) => {
    setLoading(true)
    const resp = await model.fetchRefund(ID)
    if (resp?.success) {
      setLoading(false)
      setRefund(resp?.data)
    } else {
      const msg = resp?.error?.message?.[0]
      Toast.error(msg || `Error Fetching Refund Details. Please Refresh`)
    }
    setLoading(false)
  }

  const fetchOrderDetails = async (ID) => {
    setLoading(true)
    const resp = await model.fetchStoreOrderDetails(ID)
    setLoading(false)
    if (resp.success) {
      const temp = resp.data
      setRecord(temp)
    } else {
      if (resp?.data?.error) {
        if (Array.isArray(resp.data.error.message) && resp.data.error.message.length > 0) {
          Toast.error(resp.data.error.message[0])
        }
      } else {
        Toast.error("Error Fetching Orders Details. Please Refresh")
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
    refund,
    refundSummary,
    transactionSummary,
    openRefund,
    refundInfo,
    refundMode,
    handleOpenRefund,
    handleCloseRefundSummary,
    handleCloseTransactionSummary,
    fetchOrderDetails,
    handleTransactionSummary,
    fetchRefundDetails,
    handleRefundSummary,
    getStatusColor,
    getColor
  }
}

export default useStoreOrderDetailsController
