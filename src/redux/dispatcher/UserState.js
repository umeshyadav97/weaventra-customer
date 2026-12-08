import appSlice from "@local/redux/slices/appSlice"
import { store } from "../store"

export const UserState = {
  login: (payload) => store.dispatch(appSlice.actions.login(payload)),
  logout: () => store.dispatch(appSlice.actions.logout()),
  observeLogout: () => store.dispatch(appSlice.actions.observe()),
  order: (payload) => store.dispatch(appSlice.actions.order(payload)),
  cart_count: (payload) => store.dispatch(appSlice.actions.cart_count(payload)),
  wishlist_count: (payload) => store.dispatch(appSlice.actions.wishlist_count(payload))
}
