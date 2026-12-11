import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  user: {},
  authToken: null,
  isLogged: false,
  orderDetails: {},
  cart_count: 0,
  wishlist_count: 0
}

export const appSlice = createSlice({
  name: "app-base",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload
      state.authToken = action.payload.tokens.access
      state.isLogged = true
    },
    logout: (state) => {
      state.user = {}
      state.authToken = null
      state.isLogged = false
      state.cart_count = 0
    },
    observe: (state) => {
      state.observe = new Date().getTime()
    },
    order: (state, action) => {
      state.orderDetails = action.payload
    },
    cart_count: (state, action) => {
      state.cart_count = action.payload || 0
    },
    wishlist_count: (state, action) => {
      state.wishlist_count = action.payload || 0
    }
  }
})

export default appSlice
