import { Toast } from "@local/helpers/toasts/toastHelper"
import { useSimilarProduct } from "@local/models/productsModels/similarProduct.model"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useState } from "react"

const useSimilarProductsConstroller = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const [similarProductList, setSimilarProductist] = useState([])
  const [activeItemIndex, setActiveItemIndex] = useState(0)
  const chevronWidth = 60

  const spm = useSimilarProduct()

  const fetchSimilarProductData = async (id) => {
    try {
      const resp = await spm.similarProduct(id)
      if (resp.success) {
        let resData = []
        for (let i of resp.data) {
          resData.push({
            id: i.product_id,
            url: i.cover_image_url,
            title: i.title,
            price: i.price,
            wishlist: i.wishlist,
            is_custom_product: i.is_custom_product,
            brand_name: i.brand_name,
            offer_price: i.offer ? i.offer.offer_price : "",
            category: i.category ? i.category : "",
            thumbnail: i.p_thumbnail,
            rating: i.rating
          })
        }
        setSimilarProductist(resData)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string"
          ? e.data.error?.message
          : e.data.error?.message?.[0]
      Toast.error(msg || `Error Fetching product list. Please Refresh`)
    }
  }

  const fetchNoOfCards = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth <= 700) return 1
      else if (window.innerWidth < 1120) return 2
      else if (window.innerWidth < 1480) return 3
      else return 4
    } else {
      return 4
    }
  }
  const [cardNumber, setCardNumber] = useState(fetchNoOfCards())

  const handleResize = () => {
    if (window.innerWidth < 700) {
      setCardNumber(1)
    } else if (window.innerWidth < 1120) setCardNumber(2)
    else if (window.innerWidth < 1480) {
      setCardNumber(3)
    } else {
      setCardNumber(4)
    }
  }

  return {
    fetchSimilarProductData,
    isLoggedIn,
    similarProductList,
    activeItemIndex,
    chevronWidth,
    cardNumber,
    handleResize,
    setActiveItemIndex
  }
}

export default useSimilarProductsConstroller
