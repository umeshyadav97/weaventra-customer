import { useCookies } from "react-cookie"
import { CookieKeys } from "@local/constants/cookieKeys"

export const useIsLoggedIn = () => {
  const [cookies] = useCookies([CookieKeys.Auth])
  const authToken = cookies[CookieKeys.Auth]

  return Boolean(authToken && authToken !== "undefined" && authToken !== "null")
}