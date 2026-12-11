import { useUserSession } from "@local/hooks/userSession"
import { API, NetworkManager } from "@local/network/core"
import { UserState } from "@local/redux/dispatcher/UserState"
import {
  API_TOKEN,
  IS_DEMO_LOGIN,
  IS_LOGGED,
  LOGOUT_TOKEN,
  SIGNUP_TOKEN
} from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useSelector } from "react-redux"

export const useLogoutModel = () => {
  const { isLogged } = useSelector((store) => store.app)
  const userSession = useUserSession()

  const profile = async () => {
    if (isLogged) return true
    const instance = NetworkManager(API.USER.PROFILE)
    const user = await instance.request()
    if (user.success) {
      UserState.login(user.data)
    }
    return user.success
  }

  const logout = async () => {
    const isDemoSession = StorageManager.get(IS_DEMO_LOGIN) === "true"

    if (!isDemoSession) {
      try {
        const refresh_token = StorageManager.get(LOGOUT_TOKEN)
        const instance = NetworkManager(API.USER.LOGOUT)
        await instance.request({ refresh_token })
      } catch (error) {
        console.error("Backend logout failed; clearing the local session anyway:", error)
      }
    }

    userSession.deleteSession()
    UserState.logout()
    const authStorageKeys = [
      API_TOKEN,
      IS_DEMO_LOGIN,
      IS_LOGGED,
      LOGOUT_TOKEN,
      SIGNUP_TOKEN,
      "social_signup"
    ]
    authStorageKeys.forEach((key) => StorageManager.removeItem(key))
    return true
  }

  return {
    profile,
    logout
  }
}
