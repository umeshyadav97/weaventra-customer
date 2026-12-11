import { CookieKeys, CookieOptions } from "@local/constants/cookieKeys"
import { useCookies } from "react-cookie"

export function useUserSession() {
  const [cookies, setCookie, removeCookie] = useCookies([CookieKeys.Auth])

  const setSession = (data) => {
    console.log(CookieOptions)
    setCookie(CookieKeys.Auth, data.access_token, CookieOptions)
    setCookie(CookieKeys.REFRESH_TOKEN, data.refresh_token, CookieOptions)
  }

  const deleteSession = () => {
    const sessionCookies = [CookieKeys.Auth, CookieKeys.API_TOKEN, CookieKeys.REFRESH_TOKEN]
    sessionCookies.forEach((cookie) => removeCookie(cookie, CookieOptions))
  }

  const isValidSession = () => {
    return cookies[CookieKeys.Auth] !== undefined
  }

  return {
    setSession,
    deleteSession,
    isValidSession
  }
}
