// List all endpoints here

import { HTTP_METHODS, APIRouter, APIWithOfflineRouter, APICustomRouter } from "../core/httpHelper"
import { OFFLINE } from "../offline"

// ******************
// Endpoint class takes 3 params in constructor ==> "endpoint", "http-method", "API-version"
// By default, version is set to v1
// ******************
export const API = {
  AUTH: {
    // if you want to return offline json if api fails
    LOGIN: new APIWithOfflineRouter("/customer/login", HTTP_METHODS.POST, OFFLINE.LOGIN),
    LOGIN_GOOGLE: new APIWithOfflineRouter(
      "/user/google-login/",
      HTTP_METHODS.POST,
      OFFLINE.LOGINGOOGLE
    ),
    LOGIN_FACEBOOK: new APIWithOfflineRouter(
      "/user/facebook-login/",
      HTTP_METHODS.POST,
      OFFLINE.LOGINFACEBOOK
    ),
    SIGNUP: new APIWithOfflineRouter("/customer/signup", HTTP_METHODS.POST, OFFLINE.SIGNUP),
    FORGOTPASSWORD: new APIWithOfflineRouter(
      "/user/forgot-password",
      HTTP_METHODS.POST,
      OFFLINE.FORGOTPASSWORD
    ),
    RESETPASSWORD: new APIWithOfflineRouter(
      "/user/reset-password",
      HTTP_METHODS.PATCH,
      OFFLINE.RESETPASSWORD
    ),
    VERIFYOTP: new APIWithOfflineRouter("/auth/login/send-otp", HTTP_METHODS.POST, OFFLINE.LOGIN),
    REFRESH_TOKEN: new APIRouter("/user/token/refresh", HTTP_METHODS.POST)
  },
  USER: {
    PROFILE: new APIWithOfflineRouter("/user/profile/", HTTP_METHODS.GET, OFFLINE.PROFILE),
    LOGOUT: new APIRouter("/user/logout", HTTP_METHODS.DEL, HTTP_METHODS.LOGOUT)
  },
  PRODUCTS: {
    PRODUCT_LISTING: new APIRouter("/product/customer/", HTTP_METHODS.GET),
    PRODUCT_WISHLIST: new APIRouter("/customer/wishlist", HTTP_METHODS.POST),
    REMOVE_WISHLIST: new APIRouter("/customer/wishlist", HTTP_METHODS.DEL),
    PRODUCT: new APIRouter("/product", HTTP_METHODS.GET),
    PRODUCT_DETAILS: new APIRouter("/product/customer/product/detail", HTTP_METHODS.GET),
    SAVE_CART: new APIRouter("/customer/cart/rtw/add", HTTP_METHODS.POST),
    CHECK_CART: new APIRouter("/customer/cart/check", HTTP_METHODS.GET),
    SIZE_CHART: new APIRouter("/product/designer/create", HTTP_METHODS.GET),
    SIMILAR_PRODUCT_LISTING: new APIRouter("/product/customer/similar", HTTP_METHODS.GET),
    GET_AVG_RATING_REVIEW: new APIRouter("/review/rating", HTTP_METHODS.GET),
    GET_CUSTOMER_REVIEW: new APIRouter("/review/customer/product", HTTP_METHODS.GET),
    CAT_PRODUCT_LISTING: new APIRouter("/product/customer", HTTP_METHODS.GET),
    LIKE_REVIEW: new APIRouter("/review/customer/like", HTTP_METHODS.PATCH),
    SAVE_REVIEW: new APIRouter("/review/customer/product", HTTP_METHODS.POST)
  },
  MEDIA: {
    // if you want to upload a file with or without data
    UPLOAD: new APIRouter("/media", HTTP_METHODS.POST),
    GET_MEDIA: new APIRouter("/media/get", HTTP_METHODS.POST)
  },
  THIRD_PARTY: {
    // If the base url is different from default
    CHECK: new APICustomRouter("https://example.com", "/test", HTTP_METHODS.GET)
  },
  HEADER: {
    WISHLIST: new APIRouter("/customer/wishlist", HTTP_METHODS.GET),
    ORDERS: new APIRouter("/order/customer/", HTTP_METHODS.GET),
    STORE_ORDERS: new APIRouter("/store/customer/order-list", HTTP_METHODS.GET),
    WISHLIST_REMOVE: new APIRouter("/customer/wishlist", HTTP_METHODS.DEL)
  },
  COMMON: {
    PARENT_CATEGORIES: new APIRouter("/categories", HTTP_METHODS.GET),
    SUB_CATEGORIES: new APIRouter("/product/customer/sub-category", HTTP_METHODS.GET),
    SIZES: new APIRouter("/product/customer/size", HTTP_METHODS.GET),
    COLORS: new APIRouter("/product/customer/colour", HTTP_METHODS.GET),
    COUNTRY_LIST: new APIRouter("/country/list", HTTP_METHODS.GET),
    STATE_LIST: new APIRouter("", HTTP_METHODS.GET),
    IN_USE_ENTITY: new APIRouter("/product/customer", HTTP_METHODS.GET)
  },
  CART: {
    CART_LIST: new APIRouter("/customer/cart/list", HTTP_METHODS.GET),
    EDIT_CART: new APIRouter("/customer/cart/rtw/edit", HTTP_METHODS.PATCH),
    DELETE_CART: new APIRouter("/customer/cart/rtw/edit", HTTP_METHODS.DEL),
    SAVED_ADDRESS: new APIRouter("/customer/saved-address", HTTP_METHODS.GET),
    DELETE_ADDRESS: new APIRouter("/customer/saved-address", HTTP_METHODS.DEL),
    SHIPPING_COST: new APIRouter("/order/customer/checkout/shipping-address", HTTP_METHODS.POST),
    CALCULATE_TAX: new APIRouter("/order/customer/checkout/payment-detail", HTTP_METHODS.POST),
    INVENTORY_CHECK: new APIRouter("/order/customer/checkout", HTTP_METHODS.POST),
    ADD_ADDRESS: new APIRouter("/customer/saved-address", HTTP_METHODS.POST),
    EDIT_ADDRESS: new APIRouter("/customer/saved-address", HTTP_METHODS.PATCH),
    PAYMENT_LIST: new APIRouter("/payment/customer/payment-method", HTTP_METHODS.GET),
    REMOVE_PAYMENT_METHOD: new APIRouter("/payment/customer/payment", HTTP_METHODS.DEL),
    CONFIRM_METHOD: new APIRouter("/order/customer/pay", HTTP_METHODS.POST),
    SELECT_PAYMENT_LIST: new APIRouter("/payment/customer/payment-method", HTTP_METHODS.POST)
  },
  PROFILE: {
    PROFILE_DETAILS: new APIRouter("/customer/profile", HTTP_METHODS.GET),
    UPDATE_PROFILE: new APIRouter("/customer/profile", HTTP_METHODS.PATCH),
    UPDATE_PHONE: new APIRouter("/customer/update/phone", HTTP_METHODS.PATCH),
    SEND_OTP: new APIRouter("/customer/send-otp", HTTP_METHODS.POST),
    DEFAULT_ADDRESS: new APIRouter("/customer/saved-address", HTTP_METHODS.PATCH),
    CHANGE_PASSWORD: new APIRouter("/user/change-password", HTTP_METHODS.PATCH)
  },
  ORDERS: {
    STORE_ORDER_DETAIL: new APIRouter("/store/customer/order", HTTP_METHODS.GET),
    ONLINE_ORDER_DETAIL: new APIRouter("/order/customer", HTTP_METHODS.GET),
    CANCEL_ORDER: new APIRouter("/order/customer", HTTP_METHODS.PATCH),
    DOWNLOAD_INVOICE: new APIRouter("/order/invoice", HTTP_METHODS.GET)
  }
}
