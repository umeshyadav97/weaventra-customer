import { useCatProductListing } from "@local/models/productsModels/categoryProduct.model"
import { useState } from "react"

const useCategoryProductsConstroller = () => {
  const [productsData, setProductsData] = useState([])
  const [nextPage, setNextPage] = useState("")
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)

  const productListing = useCatProductListing()

  const fetchProducts = async (ID) => {
    const resp = await productListing.products(ID)
    if (resp?.success) {
      let resData = []
      setPage(1)
      for (let i of resp.data.results) {
        resData.push({
          id: i.product_id,
          url: i.cover_image_url,
          title: i.title,
          price: i.price,
          wishlist: i.wishlist,
          is_custom_product: i.is_custom_product,
          offer_price: i.offer ? i.offer.offer_price : "",
          category: i.category ? i.category : "",
          rating: i.rating,
          thumbnail: i.p_thumbnail
        })
      }
      if (resp.data.next == null) {
        setHasMore(false)
      } else if (resp.data.next !== null) {
        setHasMore(true)
      }
      if (resData.length === resp.data.count) {
        setHasMore(false)
      }
      setNextPage(resp.data.next ? resp.data.next : "")
      setProductsData(resData)
    }
  }

  {
    /*fetch products for next page */
  }
  const fetchMoreProducts = async (ID) => {
    const resp = await productListing.MoreProducts(ID, page)
    let resData = []
    setPage(page + 1)
    for (let i of resp.data.results) {
      resData.push({
        id: i.product_id,
        url: i.cover_image_url,
        title: i.title,
        price: i.price,
        wishlist: i.wishlist,
        is_custom_product: i.is_custom_product,
        offer_price: i.offer ? i.offer.offer_price : "",
        category: i.category ? i.category : "",
        rating: i.rating,
        thumbnail: i.p_thumbnail
      })
    }
    setProductsData([...productsData, ...resData])
  }

  return {
    fetchProducts,
    fetchMoreProducts,
    productsData,
    nextPage,
    hasMore
  }
}

export default useCategoryProductsConstroller
