
import { Toast } from "@local/helpers/toasts/toastHelper"
// import { useWishlistModel } from "@local/models/privateModels/wishlist.model"
import { useState } from "react"
import { UserState } from "@local/redux/dispatcher/UserState"

const dummyWishlist = [
  {
    id: 201,
    product_data: {
      product_id: 1001,
      title: "Premium Floral Area Rug",
      price: "249.99",
      cover_image_url: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600"
    }
  },
  {
    id: 202,
    product_data: {
      product_id: 1002,
      title: "Modern Abstract Living Room Rug",
      price: "189.50",
      cover_image_url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
    }
  },
  {
    id: 203,
    product_data: {
      product_id: 1003,
      title: "Handwoven Jute Natural Rug",
      price: "129.99",
      cover_image_url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
    }
  },
  {
    id: 204,
    product_data: {
      product_id: 1004,
      title: "Luxury Beige Geometric Carpet",
      price: "299.00",
      cover_image_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"
    }
  },
  {
    id: 205,
    product_data: {
      product_id: 1005,
      title: "Vintage Persian Style Rug",
      price: "349.99",
      cover_image_url: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600"
    }
  },
  {
    id: 206,
    product_data: {
      product_id: 1006,
      title: "Minimalist Modern Bedroom Rug",
      price: "159.99",
      cover_image_url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"
    }
  },
  {
    id: 207,
    product_data: {
      product_id: 1007,
      title: "Traditional Handmade Wool Carpet",
      price: "429.00",
      cover_image_url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600"
    }
  },
  {
    id: 208,
    product_data: {
      product_id: 1008,
      title: "Contemporary Round Living Room Rug",
      price: "119.99",
      cover_image_url: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600"
    }
  },
  {
    id: 209,
    product_data: {
      product_id: 1009,
      title: "Elegant Textured Neutral Carpet",
      price: "219.50",
      cover_image_url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600"
    }
  },
  {
    id: 210,
    product_data: {
      product_id: 1010,
      title: "Premium Modern Patterned Rug",
      price: "279.99",
      cover_image_url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600"
    }
  }
]

const useWishlistController = () => {
  const PAGE_SIZE = 6

  const [loading, setLoading] = useState(false)
  const [record, setRecord] = useState(dummyWishlist.slice(0, PAGE_SIZE))
  const [total, setTotal] = useState(dummyWishlist.length)
  const [hasMore, setHasMore] = useState(dummyWishlist.length > PAGE_SIZE)
  const [deleting, setDeleting] = useState(false)
  const [page, setPage] = useState(1)
  const [imgLoading, setImgLoading] = useState(true)

  // Keep model for switching back to real API
  // const model = useWishlistModel()

  const filter = {
    page,
    page_size: PAGE_SIZE
  }

  // Fetch initial wishlist
  const fetchWishlistProduct = async () => {
    // REAL API - temporarily disabled
    // setLoading(true)
    // const response = await model.wishlistProduct(filter)
    // setLoading(false)
    // if (response.success) {
    //   setRecord(response.data.results)
    //   setTotal(response.data.count)
    //   setPage(1)
    //   UserState.wishlist_count(response.data.count || 0)
    //   setHasMore(response.data.next !== null)
    // }

    // DUMMY DATA
    setLoading(false)
    setPage(1)
    setRecord(dummyWishlist.slice(0, PAGE_SIZE))
    setTotal(dummyWishlist.length)
    setHasMore(dummyWishlist.length > PAGE_SIZE)
    UserState.wishlist_count(dummyWishlist.length)
  }

  // Local pagination
  const fetchMoreData = () => {
    if (loading || !hasMore) return

    setLoading(true)

    const nextPage = page + 1
    const startIndex = (nextPage - 1) * PAGE_SIZE
    const nextRecords = dummyWishlist.slice(
      startIndex,
      startIndex + PAGE_SIZE
    )

    setRecord((prev) => [...prev, ...nextRecords])
    setPage(nextPage)
    setHasMore(startIndex + PAGE_SIZE < dummyWishlist.length)

    setLoading(false)
  }

  // Remove wishlist item locally
  const removeWishlistProduct = async (ID) => {
    if (deleting) return

    setDeleting(true)

    // REAL API - temporarily disabled
    // const response = await model.removeWishlist(ID)

    // DUMMY DATA
    setRecord((prev) => {
      const updatedRecords = prev.filter((item) => item.id !== ID)
      setTotal((currentTotal) => currentTotal - 1)
      UserState.wishlist_count(Math.max(0, total - 1))
      return updatedRecords
    })

    Toast.success("Item removed from wishlist")
    setDeleting(false)
  }

  const handleDeleteItem = (e, onDelete) => {
    e.stopPropagation()
    onDelete()
  }

  return {
    loading,
    record,
    total,
    hasMore,
    fetchWishlistProduct,
    fetchMoreData,
    removeWishlistProduct,
    imgLoading,
    setImgLoading,
    handleDeleteItem
  }
}

export default useWishlistController
