import { Toast } from "@local/helpers/toasts/toastHelper"
import { usePaymentModal } from "@local/models/cart-model/payment.modal"
import { CHECKOUT_TOKEN } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { CardNumberElement, useElements, useStripe } from "@stripe/react-stripe-js"
import { useState } from "react"

const usePaymentConstroller = () => {
  const stripe = useStripe()
  const elements = useElements()
  const [mode, setMode] = useState("credit-card")
  const [checkBox, setCheckBox] = useState(false)
  const [sending, setSending] = useState(false)
  const [paymentFailure, setPaymentFailure] = useState(false)
  const [errorMessage, setErrorMessage] = useState(null)
  const [name, setName] = useState("")
  const [cardComplete, setCardComplete] = useState(false)
  const [cardStatus, setCardStatus] = useState({
    cardNumber: false,
    cardExpiry: false,
    cardCvc: false,
    name: false
  })

  const upm = usePaymentModal()

  const addBorder = (id) => {
    const note = document.getElementById(id)
    note.style.border = "2px solid #FC68A2"
  }

  const removeBorder = (id) => {
    const note = document.getElementById(id)
    note.style.border = "1px solid rgba(55, 37, 168, 0.25)"
  }

  const handleNameChange = (e) => {
    const n = e.target.value.trim()
    setName(e.target.value)
    const temp = { ...cardStatus }
    if (n.length) {
      temp["name"] = true
      setCardStatus(temp)
    } else {
      temp["name"] = false
      setCardStatus(temp)
    }
    if (temp["cardNumber"] && temp["cardExpiry"] && temp["cardCvc"] && temp["name"]) {
      setCardComplete(true)
    } else {
      setCardComplete(false)
    }
  }

  const handleMode = (status) => {
    setMode(status)
  }

  const handlePaymentFailure = (msg) => {
    setErrorMessage(msg)
    setPaymentFailure(true)
  }

  const handlePaymentFailureClose = () => {
    setPaymentFailure(false)
  }

  const handleCompleteStatus = (e) => {
    const temp = { ...cardStatus }
    temp[e.elementType] = e.complete
    setCardStatus(temp)
    if (temp["cardNumber"] && temp["cardExpiry"] && temp["cardCvc"] && temp["name"]) {
      setCardComplete(true)
    } else {
      setCardComplete(false)
    }
  }

  const handleCheckBox = () => {
    setCheckBox((prev) => !prev)
  }

  const handleSubmit = async (event, payment, addressId, onlyCustom, handleOrderSuccess) => {
    if (cardComplete) {
      try {
        setSending(true)
        event.preventDefault()

        const token = StorageManager.get(CHECKOUT_TOKEN)

        if (!stripe || !elements) {
          // Stripe.js has not loaded yet. Make sure to disable
          // form submission until Stripe.js has loaded.
          return
        }

        // Setting Payment_Method_ID
        const payload = await stripe.createPaymentMethod({
          type: "card",
          card: elements.getElement(CardNumberElement),
          billing_details: {
            name: name
          }
        })
        const paymentId = payload.paymentMethod.id

        // Saving Card if selected
        if (checkBox) {
          const payload2 = {
            payment_method_id: paymentId
          }
          await upm.selectCard(payload2)
        }

        const payload3 = {
          // ...payment,
          currency: "usd",
          payment_method_type: "card",
          payment_method: paymentId,
          shipping: addressId
        }
        let resp
        if (onlyCustom) {
          resp = await upm.placeOrder(payload3)
        } else {
          resp = await upm.placeOrder({ ...payload3, session_id: token })
        }
        if (resp.success) {
          if (resp.data?.Message) {
            // handlePlaceOrder(payload, resp.data?.order_id);
            Toast.success(resp.data.Message || "Your Order Placed Successfully")

            handleOrderSuccess(resp.data)
          } else if (resp.data?.payment_status === "requires_action") {
            const result = await stripe.handleCardAction(resp.data.client_secrete)
            if (result.paymentIntent?.status === "requires_confirmation") {
              const payload4 = {
                ...payload3,
                order_id: resp.data.order_id
              }
              let res
              if (onlyCustom) {
                res = await upm.placeOrder(payload4)
              } else {
                res = await upm.placeOrder({ ...payload4, session_id: token })
              }
              if (res.success) {
                handleOrderSuccess(res.data)
                Toast.success(res.data.Message || "Your Order Placed Successfully")
                //   handlePlaceOrder(payload, res.data?.order_id);
              }
            } else {
              const msg =
                resp?.error?.message ||
                `We are unable to authenticate your payment method at this time. 
              Please choose a different payment method and try again.`
              Toast.error(msg)
              setSending(false)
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
        handlePaymentFailure(msg)
        setSending(false)
      }
    }
  }

  return {
    mode,
    checkBox,
    cardComplete,
    sending,
    name,
    paymentFailure,
    errorMessage,
    handleCheckBox,
    handlePaymentFailureClose,
    handleMode,
    handlePaymentFailure,
    handleSubmit,
    handleCompleteStatus,
    removeBorder,
    addBorder,
    handleNameChange
  }
}

export default usePaymentConstroller
