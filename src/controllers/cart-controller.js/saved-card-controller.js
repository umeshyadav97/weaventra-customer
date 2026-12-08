import { Toast } from "@local/helpers/toasts/toastHelper"
import { useStripe } from "@stripe/react-stripe-js"
import { useState } from "react"
import VisaImg from "@local/assets/images/icons/paymentIcons/visa.svg"
import MasterCardImg from "@local/assets/images/icons/paymentIcons/mastercard.svg"
import AmexImg from "@local/assets/images/icons/paymentIcons/amex.svg"
import JcbImg from "@local/assets/images/icons/paymentIcons/jcb.svg"
import UnionPayImg from "@local/assets/images/icons/paymentIcons/unionpay.svg"
import DinersImg from "@local/assets/images/icons/paymentIcons/diners.svg"
import DiscoverImg from "@local/assets/images/icons/paymentIcons/discover.svg"
import UnknownImg from "@local/assets/images/icons/paymentIcons/unknown.svg"
import StorageManager from "@local/storage/StorageManager"
import { CHECKOUT_TOKEN } from "@local/storage/StorageKeys"
import { useCardsModal } from "@local/models/cart-model/saved.cards.modal"

const useSavedCardConstroller = () => {
  const stripe = useStripe()
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [activeCard, setActiveCard] = useState(null)
  const [isDisabled, setIsDisabled] = useState(true)
  const [cards, setCards] = useState([])
  const [cvv, setCvv] = useState("")

  const scm = useCardsModal()

  const handleToggle = (id) => {
    setActiveCard(id)
    setCvv("")
    setIsDisabled(true)
  }

  const handleCvvChange = (e) => {
    let value = e.target.value
    if (value.length > 4) {
      value = value.substr(0, 4)
    }
    if (value.length >= 3) {
      setIsDisabled(false)
    } else {
      setIsDisabled(true)
    }
    setCvv(value)
  }

  const chooseIcon = (key) => {
    switch (key) {
      case "visa":
        return VisaImg
      case "mastercard":
        return MasterCardImg
      case "amex":
        return AmexImg
      case "jcb":
        return JcbImg
      case "unionpay":
        return UnionPayImg
      case "diners":
        return DinersImg
      case "discover":
        return DiscoverImg
      default:
        return UnknownImg
    }
  }

  const handleSubmit = async (
    payment,
    handlePaymentFailure,
    addressId,
    onlyCustom,
    handleOrderSuccess,
    cartItems
  ) => {
    try {
      setUpdating(true)
      const arr = cards.filter((item) => item.id === activeCard)
      const card = arr[0].card

      const token = StorageManager.get(CHECKOUT_TOKEN)

      const payload = {
        ...payment,
        currency: "usd",
        payment_method_type: "card",
        payment_method: activeCard,
        shipping: addressId,
        card
      }
      let resp
      if (onlyCustom) {
        resp = await scm.placeOrder(payload)
      } else {
        resp = await scm.placeOrder({ ...payload, session_id: token })
      }
      if (resp.success) {
        if (resp.data?.Message) {
          Toast.success(resp.data.Message || "Your Order Placed Successfully")
          handleOrderSuccess(resp.data)
          //   handlePlaceOrder(card, resp.data?.order_id);
        } else if (resp.data?.payment_status === "requires_action") {
          const result = await stripe.handleCardAction(resp.data.client_secrete)
          if (result.paymentIntent?.status === "requires_confirmation") {
            const payload2 = {
              ...payload,
              order_id: resp.data.order_id,
              cartItems
            }
            let res
            if (onlyCustom) {
              res = await scm.placeOrder(payload2)
            } else {
              res = await scm.placeOrder({ ...payload2, session_id: token })
            }
            if (res.success) {
              if (res.data?.Message) {
                handleOrderSuccess(res.data)
                Toast.success(res.data.Message || "Your Order Placed Successfully")
                // handlePlaceOrder(card, res.data?.order_id);
              }
            }
          } else {
            const msg =
              resp?.error?.message ||
              `We are unable to authenticate your payment method at this time. 
            Please choose a different payment method and try again.`
            Toast.error(msg)
            handlePaymentFailure(msg)
          }
        }
      }
    } catch (e) {
      const msg =
        typeof e.data?.error?.message === "string"
          ? e.data?.error?.message
          : e.data?.error?.message[0]
      Toast.error(msg || `Error Processing Payment. Please try again`)
      handlePaymentFailure(msg || `Error Processing Payment. Please try again`)
    } finally {
      setUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (!deleting) {
      try {
        setDeleting(true)
        const resp = await scm.deleteCard(confirmDelete.id)
        if (resp.success) {
          const msg = resp.data?.message
          Toast.success(msg || "Card removed successfully")
          fetchSavedCards()
        }
      } catch (e) {
        const msg =
          typeof e.data?.error?.message === "string"
            ? e.data?.error?.message
            : e.data?.error?.message[0]
        Toast.error(msg || `Error removing card`)
      } finally {
        setDeleting(false)
        setConfirmDelete(false)
      }
    }
  }

  const fetchSavedCards = async () => {
    try {
      setLoading(true)
      const resp = await scm.savedCard()
      if (resp.success) {
        const temp = resp.data
        let tempData = temp.data
        if (tempData.length) {
          setActiveCard(tempData[0].id)
          tempData = tempData.map((item) => ({
            ...item,
            card_type: chooseIcon(item.card.brand)
          }))
        }
        setCards(tempData)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error fetching saved cards. Please try again`)
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    updating,
    cvv,
    isDisabled,
    cards,
    activeCard,
    confirmDelete,
    fetchSavedCards,
    setConfirmDelete,
    setActiveCard,
    chooseIcon,
    handleToggle,
    handleCvvChange,
    handleSubmit,
    handleDelete
  }
}

export default useSavedCardConstroller
