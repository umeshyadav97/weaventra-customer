import { Toast } from "@local/helpers/toasts/toastHelper"
import { useProductDetails } from "@local/models/productsModels/product-details.model"
import { useProductListing } from "@local/models/productsModels/product-listing.model"
import { UserState } from "@local/redux/dispatcher/UserState"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useRouter } from "next/router"
import { useState } from "react"
import { useSelector } from "react-redux"

const useProductDetailsController = () => {
  const router = useRouter()
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const [loading, setLoading] = useState(true)
  const [price, setPrice] = useState(0)
  const [variantList, setVariantList] = useState([])
  const [sizeList, setSizeList] = useState([])
  const [productDetails, setProductDeatails] = useState({})
  const [coverImage, setCoverImage] = useState(null)
  const [productImage, setProductImage] = useState([])
  const [wishlist, setWishlistFlag] = useState(productDetails.wishlist === null ? false : true)
  const [wishlistId, setWishlistId] = useState(
    productDetails.wishlist == null ? "" : productDetails.wishlist.id
  )
  const [activeItemCoverIndex, setActiveItemCoverIndex] = useState(0)
  const [activeItemVariantIndex, setActiveItemVariantIndex] = useState(0)
  const [cartFlag, setCartFlag] = useState(false)
  const [sizeId, setsizeId] = useState("")
  const [itemExist, setItemExist] = useState("")
  const [variantId, setvariantId] = useState(null)
  const [colourId, setColourId] = useState(null)
  const [sizeFlag, setSizeFlag] = useState(false)
  const [colorFlag, setColorFlag] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [addedToWishList, setAddedToWishlist] = useState(false)
  const [product, setProduct] = useState("")
  const cartCount = useSelector((state) => state?.app?.cart_count)

  const pdm = useProductDetails()
  const wpm = useProductListing()

  const fetchProductDetails = async (ID) => {
    setLoading(true)
    try {
      const response = await fetch(`https://dummyjson.com/products/${ID}`)
      if (!response.ok) {
        throw new Error(`Product request failed with status ${response.status}`)
      }

      const product = await response.json()
      const images = product.images?.length ? product.images : [product.thumbnail].filter(Boolean)
      const details = {
        ...product,
        id: product.id,
        source: "dummyjson",
        cover_image_url: images[0] || "",
        sub_images_url: images,
        product_sizes: [],
        variants: [],
        wishlist: null,
        customer_reviews: {
          rating: product.rating || 0,
          reviews: product.reviews?.length || 0
        },
        product_type: product.category,
        product_code: product.sku || `DJ-${product.id}`,
        parent_category: product.category,
        is_custom_product: false,
        is_purchased: false
      }

      setProductDeatails(details)
      setPrice(product.price || 0)
      setSizeList([])
      setVariantList([])
      setCoverImage(details.cover_image_url)
      setProductImage(images)
      setWishlistId("")
      setWishlistFlag(false)
    } catch (error) {
      console.error("Failed to fetch DummyJSON product details:", error)
      Toast.error("Could not load this product. Please try again.")
    } finally {
      setLoading(false)
    }
  }
  const handleSizeChange = async (productId, size_id) => {
    setCartFlag(false)
    setsizeId(size_id)
    const resp = await pdm.handleSize(productId, size_id)
    if (resp.success) {
      setVariantList(resp.data)
    }
  }

  const handleChangeVariantCaraosalImage = (variantImage) => {
    setCoverImage(variantImage.cover_image_url)
    let variantCoverImageList = []
    for (const [value] of Object.entries(variantImage.variant_images)) {
      variantCoverImageList.push(value !== null ? value : "")
    }
    setProductImage(variantCoverImageList)
  }

  const handleVariantChange = async (
    productId,
    variant_id,
    colour_id,
    cover_image_url,
    variantImages
  ) => {
    setCartFlag(false)
    setCoverImage(cover_image_url)
    setvariantId(variant_id)
    setProductImage(variantImages)
    setColourId(colour_id)
    const resp = await pdm.handleVariant(productId, variant_id)
    if (resp.success) {
      setSizeList(resp.data)
    }
  }

  const handleSaveToCart = async (quantity) => {
    setIsClicked(true)
    const payload = {
      product: productDetails?.id,
      size: sizeId,
      variant: variantId,
      quantity: quantity
    }
    if (isLoggedIn) {
      if (sizeId && variantId) {
        try {
          const resp = await pdm.handleSaveCart(payload)
          if (resp.success) {
            setCartFlag(true)
            setAddedToCart(false)
            UserState.cart_count(cartCount + 1)
            Toast.success(resp.data.message)
            localStorage.removeItem("variant_id")
            localStorage.removeItem("colour_id")
            localStorage.removeItem("size_id")
            localStorage.removeItem("quantity")
            localStorage.removeItem("cart_added")
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          } else {
            Toast.error("Error in adding product to cart")
          }
        }
      } else if (sizeId === "") {
        Toast.error("Please select size")
      } else if (variantId === "") {
        Toast.error("Please select color")
      }
    } else {
      localStorage.setItem("path_name", window.location.pathname)
      localStorage.setItem("variant_id", variantId)
      localStorage.setItem("colour_id", colourId)
      localStorage.setItem("quantity", quantity)
      localStorage.setItem("size_id", sizeId)
      localStorage.setItem("cart_added", true)
      Toast.error("Please login for adding product to the cart")
      router.replace("/auth/login")
    }
    setIsClicked(false)
  }

  const handleChangewishList = async (id) => {
    if (isLoggedIn) {
      if (wishlist === false) {
        try {
          const resp = await wpm.changeWishList(id)
          if (resp.success) {
            setAddedToWishlist(false)
            localStorage.removeItem("product_id")
            localStorage.removeItem("wislist_added")
            setWishlistFlag(!wishlist)
            setWishlistId(resp.data.id)
            Toast.success("Product added successfully to wishlist")
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          } else {
            Toast.error("Error in adding product to wishlist")
          }
        }
      } else if (wishlist === true) {
        try {
          const resp = await wpm.removeWishlist(wishlistId)
          if (resp.success) {
            setAddedToWishlist(false)
            localStorage.removeItem("product_id")
            localStorage.removeItem("wislist_added")
            setWishlistFlag(!wishlist)
            Toast.success(resp.data.message)
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          } else {
            Toast.error("Error in removing product from wishlist")
          }
        }
      }
    } else {
      localStorage.setItem("path_name", window.location.pathname)
      localStorage.setItem("wislist_added", true)
      localStorage.setItem("product_id", id)
      Toast.error("Please login for adding product to the wishlist")
      router.replace("/auth/login")
    }
  }

  const checkItemExistInCart = async (variantId, sizeId) => {
    if (isLoggedIn) {
      if (variantId && sizeId) {
        try {
          const resp = await pdm.checkItemInCart(variantId, sizeId)
          if (resp.success) {
            setItemExist(resp.data.is_item_exists)
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          }
        }
      }
    }
  }

  return {
    fetchProductDetails,
    loading,
    productDetails,
    price,
    variantList,
    sizeList,
    coverImage,
    setCoverImage,
    productImage,
    wishlist,
    wishlistId,
    activeItemCoverIndex,
    activeItemVariantIndex,
    setActiveItemCoverIndex,
    setActiveItemVariantIndex,
    handleChangeVariantCaraosalImage,
    cartFlag,
    sizeId,
    handleSizeChange,
    itemExist,
    setItemExist,
    handleVariantChange,
    sizeFlag,
    colorFlag,
    isClicked,
    variantId,
    handleSaveToCart,
    handleChangewishList,
    colourId,
    setSizeFlag,
    setColorFlag,
    isLoggedIn,
    addedToCart,
    setvariantId,
    quantity,
    setQuantity,
    setAddedToCart,
    addedToWishList,
    setAddedToWishlist,
    product,
    setProduct,
    setsizeId,
    setColourId,
    checkItemExistInCart
  }
}

export default useProductDetailsController
