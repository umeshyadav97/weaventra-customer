import { useRouter } from "next/router"
import { useState } from "react"
import { useForgotPasswordModel } from "../../models/auth-models/forgot-password.model"
import { Toast } from "@local/helpers/toasts/toastHelper"

export const useForgotPasswordController = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [storedEmail, setStoredEmail] = useState("")
  const router = useRouter()
  const model = useForgotPasswordModel()

  const sendEmail = async (values) => {
    setStoredEmail({ ...values })
    const payload = {
      ...values,
      user_type: "CUSTOMER"
    }
    setShowLoader(true)
    const response = await model.sendEmail(payload)
    setShowLoader(false)
    if (response.success) {
      setIsEmailSent(true)
      Toast.success(response.data.message)
    } else {
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Error occurs")
      }
    }
  }

  const togglePasswordVisiblity = () => {
    setShowPassword((prev) => !prev)
  }

  const navigateToLogin = () => {
    router.push("/auth/login")
  }

  return {
    showPassword,
    showLoader,
    togglePasswordVisiblity,
    sendEmail,
    navigateToLogin,
    isEmailSent,
    storedEmail
  }
}
