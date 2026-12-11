
import { Toast } from "@local/helpers/toasts/toastHelper"
import { useOrderModel } from "@local/models/privateModels/order.model"
import { useMediaQuery } from "@mui/material"
import { useState } from "react"

// Temporary dummy data
const dummyOrders = [
  {
    id: 101,
    unique_order_id: "ORD-2026-001",
    order_status: "DELIVERED",
    created_at: "2026-12-10T10:30:00Z",
    total_amount: 459.99,
    product_count: 2,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400"
  },
  {
    id: 102,
    unique_order_id: "ORD-2026-002",
    order_status: "IN_PROGRESS",
    created_at: "2026-12-09T14:20:00Z",
    total_amount: 129.50,
    product_count: 1,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  },
  {
    id: 103,
    unique_order_id: "ORD-2026-003",
    order_status: "PENDING",
    created_at: "2026-12-08T09:15:00Z",
    total_amount: 89.99,
    product_count: 3,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
  },
  {
    id: 104,
    unique_order_id: "ORD-2026-004",
    order_status: "CANCELLED",
    created_at: "2026-12-07T16:45:00Z",
    total_amount: 249.99,
    product_count: 2,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400"
  },
  {
    id: 105,
    unique_order_id: "ORD-2026-005",
    order_status: "SHIPPED",
    created_at: "2026-12-06T11:30:00Z",
    total_amount: 179.99,
    product_count: 1,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400"
  },
  {
    id: 106,
    unique_order_id: "ORD-2026-006",
    order_status: "DELIVERED",
    created_at: "2026-12-05T13:10:00Z",
    total_amount: 320.00,
    product_count: 4,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400"
  },
  {
    id: 107,
    unique_order_id: "ORD-2026-007",
    order_status: "PROCESSING",
    created_at: "2026-12-04T08:45:00Z",
    total_amount: 59.99,
    product_count: 1,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
  },
  {
    id: 108,
    unique_order_id: "ORD-2026-008",
    order_status: "DELIVERED",
    created_at: "2026-12-03T17:20:00Z",
    total_amount: 149.99,
    product_count: 2,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400"
  },
  {
    id: 109,
    unique_order_id: "ORD-2026-009",
    order_status: "REFUND",
    created_at: "2026-12-02T12:00:00Z",
    total_amount: 199.00,
    product_count: 1,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  },
  {
    id: 110,
    unique_order_id: "ORD-2026-010",
    order_status: "SHIPPED",
    created_at: "2026-12-01T15:30:00Z",
    total_amount: 89.50,
    product_count: 2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
  },
  {
    id: 111,
    unique_order_id: "ORD-2026-011",
    order_status: "DELIVERED",
    created_at: "2026-11-29T10:15:00Z",
    total_amount: 399.99,
    product_count: 1,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400"
  },
  {
    id: 112,
    unique_order_id: "ORD-2026-012",
    order_status: "PENDING",
    created_at: "2026-11-28T09:00:00Z",
    total_amount: 75.00,
    product_count: 3,
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400"
  }
]

const useOnlineOrdersController = () => {
  const PAGE_SIZE = 10

  const mobileScreen = useMediaQuery("(max-width:600px)")
  const mdScreen = useMediaQuery("(max-width:960px)")

  const [loading, setLoading] = useState(false)
  const [record, setRecord] = useState(dummyOrders.slice(0, PAGE_SIZE))
  const [hasMore, setHasMore] = useState(dummyOrders.length > PAGE_SIZE)
  const [page, setPage] = useState(1)

  // Keep real API model for future use
  const model = useOrderModel()

  const filter = {
    page,
    page_size: PAGE_SIZE
  }

  // Fetch initial orders
  const fetchOrders = async () => {
    // REAL API - temporarily disabled
    // setLoading(true)
    // const response = await model.fetchOrder(filter)
    // setLoading(false)

    // if (response.success) {
    //   setRecord(response.data.results)
    //   setPage(1)
    //   setHasMore(response.data.next !== null)
    // }

    // DUMMY DATA
    setLoading(false)
    setPage(1)
    setRecord(dummyOrders.slice(0, PAGE_SIZE))
    setHasMore(dummyOrders.length > PAGE_SIZE)
  }

  // Fetch next page (local pagination)
  const fetchMoreData = () => {
    if (loading || !hasMore) return

    setLoading(true)

    const nextPage = page + 1
    const startIndex = (nextPage - 1) * PAGE_SIZE
    const nextRecords = dummyOrders.slice(
      startIndex,
      startIndex + PAGE_SIZE
    )

    setRecord((prev) => [...prev, ...nextRecords])
    setPage(nextPage)
    setHasMore(startIndex + PAGE_SIZE < dummyOrders.length)

    setLoading(false)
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
