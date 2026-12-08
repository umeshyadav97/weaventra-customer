import { convertDateFormat, getTime } from "@local/helpers/app-dates/dates"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { useOrderModel } from "@local/models/privateModels/order.model"
import { useRouter } from "next/router"
import { useState } from "react"

function getSteps() {
  return [
    {
      label: "Pending",
      date: "",
      time: ""
    },
    {
      label: "Confirmed",
      date: "",
      time: ""
    },
    {
      label: "Shipped",
      date: "",
      time: ""
    },
    {
      label: "Delivered"
    }
  ]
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
    default:
      return "#FFF0C1"
  }
}

const useOnlineOrderDetailsController = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [record, setRecord] = useState([])
  const [steps, setSteps] = useState(getSteps())
  const [payment, setPayment] = useState(null)
  const [openCancelOrder, setOpenCancelOrder] = useState(false)
  const [date, setDate] = useState("")
  const [statusColor, setStatusColor] = useState("")
  const [activeStep, setActiveStep] = useState(0)
  const [imgLoading, setImgLoading] = useState(true)
  const [InvoiceData, setInvoiceData] = useState(false)
  const model = useOrderModel()

  const handleCancelOrder = async (ID, data) => {
    if (!updating) {
      try {
        setUpdating(true)
        if (data.other_reason === "") {
          data.other_reason = null
        }
        const payload = {
          order_status: "CANCELLED",
          cancel_reason: {
            reason: data.reason,
            other_reason: data.other_reason
          },
          cancelled_by: "CUSTOMER"
        }
        const resp = await model.cancelOrder(ID, payload)
        if (resp.success) {
          const result = resp.data
          Toast.success(result.message || "Order cancelled successfully")
          router.push("/user/orders")
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error cancelling order. Please try again`)
        setUpdating(false)
      }
      setUpdating(false)
    }
  }
  const handleInvoiceDownload = async (ID) => {
    try {
      setLoading(true)
      const resp = await model.fetchInvoice(ID)
      if (resp.success) {
        const temp = { ...resp.data }
        setInvoiceData(temp)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error downloading invoice. Please try again`)
    } finally {
      setLoading(false)
    }
  }
  const fillDateTime = (is_custom, num, date) => {
    let temp = [...steps]

    for (let i = 0; i <= num; i++) {
      temp[i].date = convertDateFormat(date[i])
      temp[i].time = getTime(date[i])
    }
    setSteps(temp)
  }
  const fetchRecord = async (ID) => {
    try {
      setLoading(true)
      const resp = await model.fetchOnlineOrderDetails(ID)
      if (resp.success) {
        const result = resp.data
        setStatusColor(getStatusColor(result.order_status))
        const order_date = convertDateFormat(result.created_at)
        if (result.order_status === "PENDING") {
          fillDateTime(false, 0, [result.order_status_history["PENDING"]])
        } else if (result.order_status === "ACCEPTED") {
          setActiveStep(1)
          fillDateTime(false, 1, [
            result.order_status_history["PENDING"],
            result.order_status_history["ACCEPTED"]
          ])
        } else if (result.order_status === "SHIPPED") {
          setActiveStep(2)
          fillDateTime(false, 2, [
            result.order_status_history["PENDING"],
            result.order_status_history["ACCEPTED"],
            result.order_status_history["SHIPPED"]
          ])
        }
        const Temp = {
          total_items: result.product_count,
          sub_total: result.sub_total,
          total_shipping_fee: result.shipping_fee,
          total_tax: result.tax,
          total_stripe_fee: result.stripe_fee,
          total_discount: result.discount,
          total_amount: result.total_amount,
          tax_details: result.tax_details
        }
        setPayment(Temp)
        setRecord(result)
        setDate(order_date)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Order Detail. Please Refresh`)
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    record,
    payment,
    openCancelOrder,
    date,
    steps,
    statusColor,
    activeStep,
    imgLoading,
    InvoiceData,
    setImgLoading,
    setOpenCancelOrder,
    fetchRecord,
    handleInvoiceDownload,
    handleCancelOrder
  }
}

export default useOnlineOrderDetailsController
