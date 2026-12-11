import { useUserSession } from "@local/hooks/userSession"
import { NetworkManager, API } from "@local/network/core"

export const useLoginModel = () => {
  const userSession = useUserSession()

  const loginByEmail = async (values) => {
    const email = values.email?.trim().toLowerCase()
    if (email === "demo@weaventra.com") {
      if (values.password !== "demo@1234") {
        return {
          success: false,
          data: { error: { message: ["Incorrect demo password"] } }
        }
      }

      const access = "weaventra-demo-access"
      const refresh = "weaventra-demo-refresh"
      let savedCart = []
      try {
        savedCart = JSON.parse(localStorage.getItem("weaventra_market_cart") || "[]")
      } catch (_error) {
        savedCart = []
      }
      const cartCount = Array.isArray(savedCart)
        ? savedCart.reduce((count, item) => count + (Number(item.quantity) || 0), 0)
        : 0
      const data = {
        id: "weaventra-demo-001",
        first_name: "Weaventra",
        last_name: "Demo",
        email,
        social_signup: false,
        cart_count: cartCount,
        access_token: access,
        refresh_token: refresh,
        tokens: { access, refresh },
        is_demo: true
      }
      userSession.setSession(data)
      return { success: true, data }
    }

    const instance = NetworkManager(API.AUTH.LOGIN)
    const response = await instance.request(values)
    if (response.success) {
      userSession.setSession(response.data)
    }
    return response
  }

  return {
    loginByEmail
  }
}
