import { Toast } from "@local/helpers/toasts/toastHelper"
import { useFilterModel } from "@local/models/productsModels/filters.model"
import { useProductListing } from "@local/models/productsModels/product-listing.model"
import { useState } from "react"
import { useWishlistModel } from "@local/models/privateModels/wishlist.model"
import { UserState } from "@local/redux/dispatcher/UserState"

const getResponseErrorMessage = (response) => {
  const message = response?.data?.error?.message
  return Array.isArray(message) ? message[0] : message
}

const useProductsConstroller = () => {
  const [productsData, setProductsData] = useState([])
  const [nextPage, setNextPage] = useState("")
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)
  const [sortValue, setSortValue] = useState(0)
  const [category, setCategory] = useState([])
  const [activeTab, setActiveTab] = useState("all")
  const [openFilter, setOpenFilter] = useState(false)
  const [subCategory, setSubCategory] = useState([])
  const [selectedSubCategorylist, setselectedSubCategorylist] = useState([])
  const [selectedSubCategoryId, setselectedSubCategoryId] = useState([])
  const [SizeList, setSizeList] = useState([])
  const [selectedSizelist, setselectedSizelist] = useState([])
  const [selectedSizeId, setselectedSizeId] = useState([])
  const [color, setColor] = useState([])
  const [selectedColorlist, setselectedColorlist] = useState([])
  const [selectedColorId, setselectedColorId] = useState([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [Price_listLabel, setPrice_listLabel] = useState([
    { label: "Start Value", value: 1 },
    { label: "EndValue", value: 9999 }
  ])
  const [Price_list, setPrice_list] = useState([1, 9999])
  const Price_Label = "Price Range"
  const Filter = {
    start_price: Price_list?.[0],
    end_price: Price_list?.[1],
    page: page,
    page_size: 12
  }
  const model = useFilterModel()

  const productListing = useProductListing()
  const WishlistModel = useWishlistModel()

  const fetchCategory = async () => {
    const resp = await model.category()
    if (resp?.success) {
      let resData1 = []
      let resData = [
        {
          title: "All",
          tab: "all",
          id: "all"
        }
      ]
      for (let i of resp.data) {
        resData1.push({
          value: i.id,
          label: i.title
        })
        resData.push({
          id: i.id,
          title: i.title,
          tab: i.id
        })
      }
      setCategory(resData)
      setActiveTab("all")
    }
  }

  const fetchSubCategory = async () => {
    const resp = await model.subCategory(activeTab)
    if (resp?.success) {
      let resData = []
      for (let i of resp.data) {
        resData.push({
          value: i.sub_category_id,
          label: i.title
        })
      }
      setSubCategory(resData)
    } else {
      const msg = getResponseErrorMessage(resp)
      Toast.error(msg || `Error Fetching Sub Category. Please Refresh`)
    }
  }

  const fetchSizes = async () => {
    const resp = await model.sizes(activeTab)
    if (resp?.success) {
      let resData = []
      for (let i of resp.data) {
        resData.push({
          value: i.id,
          label: i.title
        })
      }
      setSizeList(resData)
    } else {
      const msg = getResponseErrorMessage(resp)
      Toast.error(msg || `Error Fetching Sub Category. Please Refresh`)
    }
  }

  const fetchColors = async () => {
    const resp = await model.colors(activeTab)
    if (resp?.success) {
      let resData = []
      for (let i of resp.data.results) {
        resData.push({
          value: i.id,
          label: i.name,
          hexcode: i.hex_code
        })
      }
      setColor(resData)
    } else {
      const msg = getResponseErrorMessage(resp)
      Toast.error(msg || `Error Fetching Sub Category. Please Refresh`)
    }
  }

  const changeTab = (value) => {
    if (value) {
      handleClear()
      setActiveTab(value)
      setOpenFilter(false)
    }
  }

  const handleSort = (e) => {
    setSortValue(e)
  }

  const moreFilter = () => {
    setOpenFilter((prev) => !prev)
  }

  const handleClear = () => {
    setSortValue(0)
    setselectedSubCategorylist([])
    setselectedSubCategoryId([])
    setselectedSizelist([])
    setselectedSizeId([])
    setselectedColorlist([])
    setselectedColorId([])
    setPrice_list([1, 9999])
    setIsExpanded(false)
    setActiveTab("all")
  }

  const handleSubCategoryChange = (event) => {
    setselectedSubCategorylist(event?.target?.value)
  }

  const handleSizeChange = (event) => {
    setselectedSizelist(event?.target?.value)
  }

  const handleColorChange = (event) => {
    setselectedColorlist(event?.target?.value)
  }

  const handleClick = () => {
    setIsExpanded((prev) => !prev)
  }

  const handlePriceChangeSelect = (event) => {
    const val = [
      { label: "Start Value", value: event[0] },
      { label: "EndValue", value: event[1] }
    ]
    setPrice_listLabel(val)
    setPrice_list([event[0], event[1]])
  }

  const handleSubCategoryCheckBox = ({ value, label }) => {
    let tempData = [...selectedSubCategorylist]
    let tempId = [...selectedSubCategoryId]

    if (tempData.findIndex((item) => item === label) !== -1) {
      tempData = tempData.filter((item) => item !== label)
      tempId = tempId.filter((item) => item !== value)
    } else {
      tempId.push(value)
    }
    setselectedSubCategoryId(tempId)
  }

  const handleSizeCheckBox = ({ value, label }) => {
    let tempData = [...selectedSizelist]
    let tempId = [...selectedSizeId]

    if (tempData.findIndex((item) => item === label) !== -1) {
      tempData = tempData.filter((item) => item !== label)
      tempId = tempId.filter((item) => item !== value)
    } else {
      tempId.push(value)
    }

    setselectedSizeId(tempId)
  }

  const handleColorCheckBox = ({ value, label }) => {
    let tempData = [...selectedColorlist]
    let tempId = [...selectedColorId]

    if (tempData.findIndex((item) => item === label) !== -1) {
      tempData = tempData.filter((item) => item !== label)
      tempId = tempId.filter((item) => item !== value)
    } else {
      tempId.push(value)
    }

    setselectedColorId(tempId)
  }

  const SORT_FILTER = [
    { label: "Sort By", value: 0 },
    { label: "Latest", value: 4 },
    { label: "Sale", value: 6 },
    { label: "Price- High to Low", value: 2 },
    { label: "Price- Low to High ", value: 3 },
    { label: "Rating : High to Low", value: 5 }
  ]

  {
    /*fetch products for first page */
  }
  const fetchProducts = async (Filter, subCategoryId, sizeId, colorId, sortValue, activeTab) => {
    const resp = await productListing.products(
      Filter,
      subCategoryId,
      sizeId,
      colorId,
      sortValue,
      activeTab
    )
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
  const fetchMoreProducts = async (
    Filter,
    subCategoryId,
    sizeId,
    colorId,
    sortValue,
    activeTab
  ) => {
    const resp = await productListing.MoreProducts(
      Filter,
      subCategoryId,
      sizeId,
      colorId,
      sortValue,
      activeTab
    )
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

  const addWishlist = async (ID, e) => {
    e?.stopPropagation()
    const response = await productListing.changeWishList(ID)
    if (response.success) {
      fetchProducts(Filter)
      fetchWishlistProduct()
      Toast.success("Product added successfully to wishlist")
    } else {
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      }
    }
  }

  const removeWishlist = async (ID, e) => {
    e?.stopPropagation()
    const response = await productListing.removeWishlist(ID)
    if (response.success) {
      fetchProducts(Filter)
      fetchWishlistProduct()
      Toast.success(response?.data.message || "Product removed from wishlist")
    } else {
      if (response?.data?.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      }
    }
  }

  const fetchWishlistProduct = async () => {
    const response = await WishlistModel.wishlistProduct()
    if (response.success) {
      UserState.wishlist_count(response.data.count || 0)
    } else {
      if (response.data.error) {
        if (Array.isArray(response.data.error.message) && response.data.error.message.length > 0) {
          Toast.error(response.data.error.message[0])
        }
      } else {
        Toast.error("Error occurs while fetching wishlist product")
      }
    }
  }

  return {
    fetchProducts,
    fetchMoreProducts,
    productsData,
    nextPage,
    hasMore,
    addWishlist,
    removeWishlist,

    Filter,
    SORT_FILTER,
    sortValue,
    handleSort,
    fetchCategory,
    category,
    activeTab,
    changeTab,
    moreFilter,
    openFilter,
    handleClear,
    fetchSubCategory,
    subCategory,
    handleSubCategoryChange,
    selectedSubCategorylist,
    setselectedSubCategorylist,
    SizeList,
    selectedSizelist,
    fetchSizes,
    handleSizeChange,
    color,
    fetchColors,
    handleColorChange,
    selectedColorlist,
    isExpanded,
    handleClick,
    Price_listLabel,
    Price_Label,
    Price_list,
    setPrice_list,
    handleSubCategoryCheckBox,
    handlePriceChangeSelect,
    selectedSubCategoryId,
    handleSizeCheckBox,
    handleColorCheckBox,
    selectedSizeId,
    selectedColorId
  }
}

export default useProductsConstroller
