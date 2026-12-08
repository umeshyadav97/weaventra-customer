import { useUserSession } from "@local/hooks/userSession"
import { API, NetworkManager } from "@local/network/core"
import { UserState } from "@local/redux/dispatcher/UserState"
import { IS_LOGGED, LOGOUT_TOKEN } from "@local/storage/StorageKeys"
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
    const refresh_token = StorageManager.get(LOGOUT_TOKEN)
    const payload = {
      refresh_token
    }
    const instance = NetworkManager(API.USER.LOGOUT)
    const response = await instance.request(payload)
    if (response.success) {
      userSession.deleteSession()
      UserState.logout()
      StorageManager.removeItem(IS_LOGGED)
      localStorage.clear()
    }
    return response.success
  }

  return {
    profile,
    logout
  }
}
