import { useState } from "react"
import { useSignUpModel } from "../../models/auth-models/signup.model"
import { useRouter } from "next/router"
import { useUserSession } from "@local/hooks/userSession"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { API_TOKEN, IS_LOGGED, LOGOUT_TOKEN } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { UserState } from "@local/redux/dispatcher/UserState"
import { useCookies } from "react-cookie"
import { CookieKeys, CookieOptions } from "@local/constants/cookieKeys"

export const useSignupController = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setshowConfirmPassword] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const [cookies, setCookie] = useCookies([CookieKeys.Auth])
  const userSession = useUserSession()

  const router = useRouter()
  const model = useSignUpModel()

  const togglePasswordVisiblity = () => {
    setShowPassword((prev) => !prev)
  }

  const toggleConfirmPasswordVisiblity = () => {
    setshowConfirmPassword((prev) => !prev)
  }

  const handleSignup = async (values) => {
    setShowLoader(true)
    const payload = {
      email: values.email,
      password: values.password,
      first_name: values.firstname,
      last_name: values.lastname
    }
    const response = await model.signup(payload)
    setShowLoader(false)
    if (response.success) {
      UserState.login(response.data)
      const { refresh, access } = response.data.tokens
      setCookie(CookieKeys.Auth, access, CookieOptions)
      setCookie(CookieKeys.REFRESH_TOKEN, refresh, CookieOptions)
      userSession.setSession({ access_token: access, refresh_token: refresh })
      localStorage.setItem("social_signup", response.data.social_signup)
      StorageManager.put(IS_LOGGED, true)
      StorageManager.put(LOGOUT_TOKEN, refresh)
      StorageManager.put(API_TOKEN, access)
      Toast.success("email registered successfully")
    } else {
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Error in sign up,please try again")
      }
    }
  }

  const navigateToLogin = () => {
    router.push("/auth/login")
  }

  return {
    showPassword,
    showLoader,
    togglePasswordVisiblity,
    handleSignup,
    navigateToLogin,
    toggleConfirmPasswordVisiblity,
    showConfirmPassword,
    cookies
  }
}
