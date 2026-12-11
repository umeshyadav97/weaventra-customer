import { Toast } from "@local/helpers/toasts/toastHelper"
import { useCartListing } from "@local/models/cart-model/cart.model"
import { UserState } from "@local/redux/dispatcher/UserState"
import { CHECKOUT_TOKEN, IS_DEMO_LOGIN, IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useRouter } from "next/navigation"
import { useState } from "react"

const useCartConstroller = () => {
  const router = useRouter()
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const [loading, setLoading] = useState(true)
  const [isApiError, setIsApiError] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [onlyCustom, setOnlyCustom] = useState(false)
  const [record, setRecord] = useState([])
  const [address, setAddress] = useState([])
  const [addressId, setAddressId] = useState(null)
  const [editaddressId, setEditAddressId] = useState(null)
  const [payment, setPayment] = useState([])
  const [list, setList] = useState(null)
  const [total, setTotal] = useState(0)
  const [activeTab, setActiveTab] = useState("cart")
  const [confirmDelete, setConfirmDelete] = useState(false)

  const cm = useCartListing()

  const LOCAL_CART_KEY = "weaventra_market_cart"
  const readLocalCart = () => {
    try {
      const items = JSON.parse(localStorage.getItem(LOCAL_CART_KEY) || "[]")
      return Array.isArray(items) ? items : []
    } catch (_error) {
      return []
    }
  }
  const getUnitPrice = (item) =>
    Number(item.unit_price ?? item.product_details?.price) ||
    (Number(item.sub_total) || 0) / Math.max(1, Number(item.quantity) || 1)
  const isLocalCartMode = () =>
    StorageManager.get(IS_DEMO_LOGIN) === "true" ||
    readLocalCart().some((item) => item?.is_marketplace_product)

  const updateLocalCart = (items) => {
    const normalizedItems = items.map((item) => {
      const quantity = Math.max(1, Number(item.quantity) || 1)
      const unitPrice = getUnitPrice(item)
      return {
        ...item,
        quantity,
        unit_price: unitPrice,
        sub_total: unitPrice * quantity
      }
    })
    const subTotal = normalizedItems.reduce((sum, item) => sum + item.sub_total, 0)
    const itemCount = normalizedItems.reduce((sum, item) => sum + item.quantity, 0)

    localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(normalizedItems))
    setRecord(normalizedItems)
    setTotal(normalizedItems.length)
    setPayment({
      total_items: itemCount,
      total_discount: 0,
      total_shipping_fee: 0,
      sub_total: subTotal,
      total_amount: subTotal
    })
    UserState.cart_count(itemCount)
    window.dispatchEvent(new Event("weaventra:guest-cart-updated"))
  }

  const handleActiveTab = (tab, id) => {
    setActiveTab(tab)
    if (tab === "shipping") {
      fetchSavedAddresses()
    } else if (tab === "edit-address") {
      setEditAddressId(id)
    }
  }

  const handleOrderSuccess = (data) => {
    UserState.order(data)
    router.push("/user/cart/orderSuccess")
  }

  const handleChangeQuantity = async (ID, count) => {
    if (!updating) {
      if (count === 0) {
        handleRemoveItem(ID)
        return
      }
      if (isLocalCartMode()) {
        const items = readLocalCart().map((item) =>
          item.id === ID
            ? { ...item, quantity: count, sub_total: getUnitPrice(item) * count }
            : item
        )
        updateLocalCart(items)
        return
      }
      try {
        setUpdating(true)
        const payload = {
          quantity: count
        }
        const resp = await cm.quantityUpdate(ID, payload)
        if (resp.success) {
          const newPayment = resp.data.payment_details
          const newData = resp.data.item_data
          const temp = [...record]
          const index = temp.findIndex((el) => el.id === ID)
          temp[index] = newData
          setRecord(temp)
          setPayment(newPayment)
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error changing quantity. Please try again`)
      } finally {
        setUpdating(false)
      }
    }
  }

  const handleRemoveItem = async (ID) => {
    if (!deleting) {
      if (isLocalCartMode()) {
        const items = readLocalCart().filter((item) => item.id !== ID)
        updateLocalCart(items)
        Toast.success("Product removed from cart successfully")
        return
      }
      try {
        setDeleting(true)
        const resp = await cm.deleteItem(ID)
        if (resp.success) {
          const msg = resp.data?.message
          Toast.success(msg || "Product removed from cart successfully")
          fetchCartItems()
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error removing product. Please try again`)
      } finally {
        setDeleting(false)
      }
    }
  }

  const fetchCartItems = async () => {
    try {
      setLoading(true)
      if (isLocalCartMode()) {
        updateLocalCart(readLocalCart())
        return
      }
      const resp = await cm.cartList()
      if (resp.success) {
        const temp = resp.data
        setTotal(temp.items?.length || 0)
        UserState.cart_count(temp.items?.length || 0)
        setRecord(temp.items)
        setPayment(temp.payment_details)
      }
    } catch (e) {
      const msg =
        typeof e.data?.error?.message === "string"
          ? e.data?.error?.message
          : e.data?.error?.message[0]
      Toast.error(msg || `Error fetching cart items. Please try again`)
      setIsApiError(true)
    } finally {
      setLoading(false)
    }
  }

  const fetchSavedAddresses = async () => {
    try {
      setLoading(true)
      const resp = await cm.savedAddress()
      if (resp.success) {
        const temp = resp.data
        if (temp.results.length) {
          let arr = []
          arr = temp.results.map((item) => ({
            ...item,
            is_delivery_address: item.is_default
          }))
          setAddressId(arr[0].id)
          handleShippingFee(arr[0].id)
          setAddress(arr)
        } else {
          setAddress(temp.results)
        }
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Addresses List. Please Refresh`)
      setIsApiError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleAddressSelection = (ID) => {
    const arr = address.map((item) => ({
      ...item,
      is_delivery_address: item.id === ID
    }))
    setAddress(arr)
    setAddressId(ID)
    handleShippingFee(ID)
  }

  const handleDeleteAddress = async () => {
    if (!deleting) {
      try {
        setDeleting(true)
        const resp = await cm.deleteAddress(confirmDelete.id)
        if (resp.success) {
          Toast.success("Address Deleted Successfully")
          if (confirmDelete.id === addressId) {
            setAddressId(null)
          }
          fetchSavedAddresses()
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error Deleting Address`)
      } finally {
        setDeleting(false)
        setConfirmDelete(false)
      }
    }
  }

  const handleShippingFee = async (id) => {
    try {
      const token = StorageManager.get(CHECKOUT_TOKEN)
      const payload = {
        shipping: id,
        session_id: token
      }
      setAddressId(id)
      let resp
      if (onlyCustom) {
        resp = await cm.shippingFee(payload)
      } else {
        resp = await cm.shippingFee(payload)
      }
      if (resp.success) {
        const temp = resp.data
        setList(temp.items)
        setPayment({
          total_items: payment.total_items,
          total_discount: temp.total_discount,
          total_shipping_fee: temp.total_shipping_fee,
          sub_total: temp.sub_total,
          total_amount: temp.total_amount,
          shipping_id: temp.shipping
        })
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Shipping Fees. Please Refresh`)
      setIsApiError(true)
    }
  }

  const handleProceedToPayment = async () => {
    try {
      let resp
      if (onlyCustom) {
        const payload = {
          shipping: payment.shipping_id,
          total_shipping_fee: payment.total_shipping_fee,
          sub_total: payment.sub_total,
          total_discount: payment.total_discount,
          cart_items: list
        }
        resp = await cm.calculateTax(payload)
      } else {
        const token = StorageManager.get(CHECKOUT_TOKEN)
        // const customHeader = { "session-id": token }
        const payload = {
          shipping: addressId,
          total_shipping_fee: payment.total_shipping_fee,
          sub_total: payment.sub_total,
          total_discount: payment.total_discount,
          cart_items: list,
          session_id: token
          // customHeader
        }

        resp = await cm.calculateTax(payload)
      }
      if (resp.success) {
        const temp = resp.data
        setList(temp.items)
        setPayment({
          ...payment,
          ...{
            total_shipping_fee: temp.total_shipping_fee,
            sub_total: temp.sub_total,
            total_tax: temp.total_tax,
            total_stripe_fee: temp.total_stripe_fee,
            total_amount: temp.total_amount,
            tax_details: temp.tax_details
          }
        })
        handleActiveTab("payment")
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Taxes. Please try again`)
    }
  }

  const handleProceedToCheckout = async () => {
    try {
      const resp = await cm.proccedToCheckout()
      if (resp.success) {
        const temp = resp.data
        const arr = temp.stock_n_items
        if (arr.length) {
          let tempData = [...record]
          for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < record.length; j++) {
              if (arr[i].id === record[j].id) {
                tempData[j]["error"] = `Available Stock: ${arr[i].available_stock}`
                break
              }
            }
          }
          setRecord(tempData)
          Toast.error("Some items in your cart are not available. Please remove them")
        } else {
          if (temp.checkout_session_id) {
            StorageManager.put(CHECKOUT_TOKEN, temp.checkout_session_id)
          } else {
            StorageManager.put(CHECKOUT_TOKEN, null)
            setOnlyCustom(true)
          }
          handleActiveTab("shipping")
        }
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Some items in your cart are not available. Please try again in some time`)
    }
  }

  return {
    record,
    isLoggedIn,
    loading,
    isApiError,
    editaddressId,
    total,
    activeTab,
    payment,
    addressId,
    address,
    confirmDelete,
    handleOrderSuccess,
    handleChangeQuantity,
    handleAddressSelection,
    handleDeleteAddress,
    handleProceedToPayment,
    handleProceedToCheckout,
    fetchCartItems,
    handleActiveTab,
    setConfirmDelete,
    handleRemoveItem
  }
}

export default useCartConstroller
