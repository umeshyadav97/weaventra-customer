import { useState } from "react"
import { useCookies } from "react-cookie"
import { useRouter } from "next/router"
import { useLoginModel } from "@local/models/auth-models/login.model"
import { Toast } from "@local/helpers/toasts/toastHelper"
import StorageManager from "@local/storage/StorageManager"
import { API_TOKEN, IS_DEMO_LOGIN, IS_LOGGED, LOGOUT_TOKEN } from "@local/storage/StorageKeys"
import { UserState } from "@local/redux/dispatcher/UserState"
import { useWishlistModel } from "@local/models/privateModels/wishlist.model"
import { CookieKeys, CookieOptions } from "@local/constants/cookieKeys"

const useLoginController = () => {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showLoader, setShowLoader] = useState(false)
  const [cookies, setCookie] = useCookies([CookieKeys.Auth])

  const model = useLoginModel()
  const WishlistModel = useWishlistModel()

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev)
  }

  const userLogin = async (values) => {
    setShowLoader(true)
    const response = await model.loginByEmail(values)
    setShowLoader(false)
    if (response.success) {
      const cartCount = response?.data?.cart_count
      UserState.cart_count(cartCount || 0)
      UserState.login(response.data)
      const { refresh, access } = response.data.tokens
      setCookie(CookieKeys.Auth, access, CookieOptions)
      setCookie(CookieKeys.REFRESH_TOKEN, refresh, CookieOptions)
      StorageManager.put(IS_LOGGED, true)
      if (response.data.is_demo) {
        StorageManager.put(IS_DEMO_LOGIN, true)
      } else {
        StorageManager.removeItem(IS_DEMO_LOGIN)
      }
      StorageManager.put(LOGOUT_TOKEN, refresh)
      StorageManager.put(API_TOKEN, access)
      localStorage.setItem("social_signup", response.data.social_signup)
      Toast.success("Login Successful")
      if (!response.data.is_demo) fetchWishlistProduct()
    } else {
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Incorrect email or password")
      }
    }
  }

  const fetchWishlistProduct = async () => {
    const response = await WishlistModel.wishlistProduct()
    if (response.success) {
      UserState.wishlist_count(response.data.count || 0)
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

  const navigateToSignUp = () => {
    router.push("/auth/signup")
  }

  return {
    showPassword,
    showLoader,
    cookies,
    togglePasswordVisibility,
    userLogin,
    navigateToSignUp
  }
}

export default useLoginController
