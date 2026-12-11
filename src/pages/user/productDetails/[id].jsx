import useProductDetailsController from "@local/controllers/products-controllers/productDetails-controller"
import {
  Box,
  Breadcrumbs,
  Button,
  Divider,
  Grid,
  IconButton,
  Rating,
  Skeleton,
  Stack,
  Typography
} from "@mui/material"
import React, { useEffect } from "react"
import { useStyles } from "@local/styles/Products/productDetails"
import InputFieldHeading from "@local/components/InputFieldHeading"
import {
  AddRounded,
  ArrowBackIos,
  ArrowForwardIos,
  CheckCircleOutlineRounded,
  RemoveRounded
} from "@mui/icons-material"
import { capitalizeStr } from "@local/helpers/textUtils"
import Wishlisted from "@local/assets/images/icons/WishlistSelected.svg"
import Wishlist from "@local/assets/images/icons/WishlistIcon.svg"
import Image from "next/image"
import ItemsCarousel from "react-items-carousel"
import PlaceholderImage from "@local/assets/images/image/PlaceHolder.png"
import cartIcon from "@local/assets/images/icons/cart-unselected.svg"
import SizeChart from "@local/components/productsComponents/sizeChart"
import SimilarProductCarousal from "@local/components/productsComponents/SimilarProductCarousal"
import { useRouter } from "next/router"
import AverageRating from "@local/components/productsComponents/averageRating"
import PrimaryHeader from "@local/components/primaryHeader"

const ProductDetails = () => {
  const {
    fetchProductDetails,
    loading,
    productDetails,
    coverImage,
    setCoverImage,
    // productImage,
    price,
    sizeList,
    handleSizeChange,
    sizeId,
    variantList,
    handleVariantChange,
    variantId,
    cartFlag,
    itemExist,
    sizeFlag,
    colorFlag,
    isClicked,
    handleSaveToCart,
    handleChangewishList,
    wishlist,
    addedToCart,
    setSizeFlag,
    setColorFlag,
    setsizeId,
    setvariantId,
    setColourId,
    quantity,
    setQuantity,
    setAddedToCart,
    setAddedToWishlist,
    setProduct,
    addedToWishList,
    product,
    isLoggedIn,
    colourId,
    setActiveItemCoverIndex,
    activeItemCoverIndex,
    handleChangeVariantCaraosalImage,
    setActiveItemVariantIndex,
    activeItemVariantIndex,
    checkItemExistInCart
  } = useProductDetailsController()
  const classes = useStyles()
  const router = useRouter()

  useEffect(() => {
    fetchProductDetails(window.location.pathname.split("/")[3])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setSizeFlag(sizeId ? true : false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizeId])

  useEffect(() => {
    setColorFlag(variantId ? true : false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variantId])

  useEffect(() => {
    localStorage.removeItem("path_name")
    let size = localStorage.getItem("size_id") ? localStorage.getItem("size_id") : ""
    setsizeId(size)
    setvariantId(localStorage.getItem("variant_id") ? localStorage.getItem("variant_id") : "")
    setColourId(localStorage.getItem("colour_id") ? localStorage.getItem("colour_id") : "")
    setQuantity(localStorage.getItem("quantity") ? localStorage.getItem("quantity") : 1)
    setAddedToCart(localStorage.getItem("cart_added") ? localStorage.getItem("cart_added") : false)
    setAddedToWishlist(localStorage.getItem("wislist_added") ? true : false)
    setProduct(localStorage.getItem("product_id") ? localStorage.getItem("product_id") : "")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!loading && productDetails.source !== "dummyjson") checkItemExistInCart(variantId, sizeId)
    //eslint-disable-next-line
  }, [variantId, sizeId, loading, productDetails.source])

  useEffect(() => {
    if (
      !loading &&
      productDetails.source !== "dummyjson" &&
      addedToWishList &&
      product &&
      isLoggedIn
    ) {
      if (!wishlist) handleChangewishList(product)
    }
    //eslint-disable-next-line
  }, [product, isLoggedIn, wishlist, loading, productDetails.source])

  useEffect(() => {
    if (
      !loading &&
      productDetails.source !== "dummyjson" &&
      addedToCart &&
      isLoggedIn &&
      itemExist === false &&
      sizeId &&
      variantId &&
      colourId
    ) {
      handleSaveToCart()
    }
    //eslint-disable-next-line
  }, [variantId, colourId, sizeId, itemExist, isLoggedIn, loading, productDetails.source])

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading product details"
        sx={{ maxWidth: 1440, mx: "auto", px: { xs: 2, md: 4 }, pb: 6 }}>
        <PrimaryHeader title="Weaventra Market" />
        <Skeleton animation="wave" width={180} height={24} sx={{ mt: 3, mb: 2 }} />
        <Grid container spacing={{ xs: 3, md: 5 }}>
          <Grid item xs={12} md={6}>
            <Skeleton
              animation="wave"
              variant="rounded"
              sx={{ width: "100%", aspectRatio: "1 / 1", borderRadius: 2 }}
            />
            <Grid container spacing={1} sx={{ mt: 1 }}>
              {[0, 1, 2, 3].map((item) => (
                <Grid item xs={3} key={item}>
                  <Skeleton
                    animation="wave"
                    variant="rounded"
                    sx={{ aspectRatio: "1 / 1", borderRadius: 1 }}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton animation="wave" width="78%" height={48} />
            <Skeleton animation="wave" width={220} height={32} sx={{ mt: 1 }} />
            <Skeleton animation="wave" width={110} height={44} sx={{ mt: 2, mb: 2 }} />
            <Skeleton animation="wave" width="100%" height={24} />
            <Skeleton animation="wave" width="94%" height={24} />
            <Skeleton animation="wave" width="72%" height={24} sx={{ mb: 3 }} />
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              {[0, 1, 2, 3].map((item) => (
                <Grid item xs={6} key={item}>
                  <Skeleton animation="wave" width="55%" height={22} />
                  <Skeleton animation="wave" width="78%" height={26} />
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    )
  }
  if (!productDetails.source) {
    return <Box sx={{ p: 4 }}>Could not load product details.</Box>
  }

  if (productDetails.source === "dummyjson") {
    return (
      <Box className={classes.root}>
        <PrimaryHeader title="Weaventra Market" />
        <Breadcrumbs aria-label="breadcrumb" sx={{ mt: 2 }}>
          <Typography className={classes.Link} onClick={() => router.push("/")}>
            Home
          </Typography>
          <Typography className={classes.Link}>{productDetails.title}</Typography>
        </Breadcrumbs>
        <Grid container spacing={4} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <Box className={classes.Image} sx={{ position: "relative", overflow: "hidden" }}>
              <img
                src={coverImage || PlaceholderImage}
                alt={productDetails.title}
                className={classes.SRC}
                style={{ objectFit: "contain", padding: "16px" }}
              />
            </Box>
            <Grid container spacing={1}>
              {productDetails.sub_images_url?.map((image, index) => (
                <Grid item xs={3} key={`${image}-${index}`}>
                  <Box
                    onClick={() => setCoverImage(image)}
                    sx={{
                      aspectRatio: "1 / 1",
                      border: "1px solid var(--color-border)",
                      borderRadius: 1,
                      cursor: "pointer",
                      overflow: "hidden"
                    }}>
                    <img
                      src={image}
                      alt={`${productDetails.title} image ${index + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 1 }}>
              {productDetails.title}
            </Typography>
            <Grid container alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <Grid item>
                <Rating value={Number(productDetails.rating) || 0} precision={0.1} readOnly />
              </Grid>
              <Grid item>
                <Typography variant="body2">
                  {productDetails.rating} ({productDetails.reviews?.length || 0} reviews)
                </Typography>
              </Grid>
            </Grid>
            <Typography variant="h5" sx={{ mb: 2 }}>
              ${Number(productDetails.price || 0).toFixed(2)}
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "flex-start", sm: "center" }}
              sx={{ mb: 3 }}>
              <Box>
                <Typography variant="body2" sx={{ mb: 0.75, fontWeight: 600 }}>
                  Quantity
                </Typography>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ border: "1px solid var(--color-border)", borderRadius: 2 }}>
                  <IconButton
                    aria-label="Decrease quantity"
                    disabled={Number(quantity) <= 1}
                    onClick={() => setQuantity(Math.max(1, Number(quantity || 1) - 1))}>
                    <RemoveRounded />
                  </IconButton>
                  <Typography
                    aria-live="polite"
                    sx={{ minWidth: 34, textAlign: "center", fontWeight: 600 }}>
                    {Number(quantity) || 1}
                  </Typography>
                  <IconButton
                    aria-label="Increase quantity"
                    disabled={Number(quantity) >= Number(productDetails.stock || 1)}
                    onClick={() =>
                      setQuantity(
                        Math.min(Number(productDetails.stock || 1), Number(quantity || 1) + 1)
                      )
                    }>
                    <AddRounded />
                  </IconButton>
                </Stack>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {productDetails.stock > 0 ? `${productDetails.stock} available` : "Out of stock"}
              </Typography>
            </Stack>
            <Grid container spacing={1.5} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={8}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={isClicked || !productDetails.stock}
                  startIcon={<Image alt="" src={cartIcon} />}
                  onClick={() => handleSaveToCart(Number(quantity) || 1)}
                  sx={{ py: 1.5 }}>
                  {cartFlag ? "Add More to Cart" : "Add to Cart"}
                </Button>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  startIcon={<Image alt="" src={wishlist ? Wishlisted : Wishlist} />}
                  onClick={() => handleChangewishList(productDetails.id)}
                  sx={{ height: "100%", minHeight: 52 }}>
                  {wishlist ? "Saved" : "Wishlist"}
                </Button>
              </Grid>
            </Grid>
            <Typography sx={{ mb: 3 }}>{productDetails.description}</Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography className={classes.Heading}>Brand</Typography>
                <Typography className={classes.SubHeading}>
                  {productDetails.brand || "—"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography className={classes.Heading}>Category</Typography>
                <Typography className={classes.SubHeading} sx={{ textTransform: "capitalize" }}>
                  {productDetails.category}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography className={classes.Heading}>Availability</Typography>
                <Typography className={classes.SubHeading}>
                  {productDetails.stock > 0 ? `${productDetails.stock} in stock` : "Out of stock"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography className={classes.Heading}>Discount</Typography>
                <Typography className={classes.SubHeading}>
                  {productDetails.discountPercentage}%
                </Typography>
              </Grid>
              {productDetails.tags?.length > 0 && (
                <Grid item xs={12}>
                  <Typography className={classes.Heading}>Tags</Typography>
                  <Typography className={classes.SubHeading}>
                    {productDetails.tags.join(", ")}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Box>
    )
  }
  return (
    <React.Fragment>
      <Box className={classes.root}>
        <Breadcrumbs aria-label="breadcrumb">
          <Grid color="inherit" onClick={() => router.push("/user/dashboard")}>
            <Typography className={classes.Link}>Home</Typography>
          </Grid>
          <Grid color="inherit">
            <Typography className={classes.Link}>{productDetails.title}</Typography>
          </Grid>
        </Breadcrumbs>
        <br />
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6}>
            <Grid container>
              <Grid item xs={12} lg={11} xl={10}>
                <ItemsCarousel
                  requestToChangeActive={setActiveItemCoverIndex}
                  activeItemIndex={activeItemCoverIndex}
                  numberOfCards={1}
                  infiniteLoop="true"
                  leftChevron={<ArrowBackIos fontSize="large" style={{ marginRight: "-15px" }} />}
                  rightChevron={<ArrowForwardIos fontSize="large" />}
                  outsideChevron
                  chevronWidth={30}>
                  <div className={classes.Image}>
                    <img
                      src={coverImage ? coverImage : PlaceholderImage}
                      alt="cover"
                      className={classes.SRC}
                    />
                  </div>
                  {/* Future use */}
                  {/* {productImage?.length > 0 &&
                    productImage?.map((coverImage, index) =>
                      coverImage !== null ? (
                        <div key={index} className={classes.Image}>
                          <Image
                            className={classes.SRC}
                            src={coverImage ? coverImage : PlaceholderImage}
                            alt="cover"
                            height={300}
                            width={300}
                            style={{
                              borderRadius: "8px",
                            }}
                          />
                        </div>
                      ) : (
                        ""
                      )
                    )} */}
                </ItemsCarousel>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={11} xl={10}>
                <ItemsCarousel
                  requestToChangeActive={setActiveItemVariantIndex}
                  activeItemIndex={activeItemVariantIndex}
                  numberOfCards={2}
                  infiniteLoop="true"
                  leftChevron={<ArrowBackIos fontSize="large" style={{ marginRight: "-15px" }} />}
                  rightChevron={<ArrowForwardIos fontSize="large" />}
                  outsideChevron
                  chevronWidth={35}>
                  {productDetails.variants
                    ? productDetails.variants.length > 1
                      ? productDetails.variants.map((variantImage, index) => (
                          <div
                            key={index}
                            onClick={() => handleChangeVariantCaraosalImage(variantImage)}
                            className={classes.detailImage}>
                            <img
                              src={variantImage?.cover_image_url || PlaceholderImage}
                              alt="variant"
                              className={classes.SRC}
                            />
                          </div>
                        ))
                      : ""
                    : ""}
                </ItemsCarousel>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
            <Grid container direction="column" mt={3}>
              <Grid item>
                <Typography variant="heading1">{capitalizeStr(productDetails.title)}</Typography>
              </Grid>
              {productDetails.customer_reviews ? (
                productDetails.customer_reviews.reviews !== 0 ? (
                  <Grid container style={{ marginBottom: "20px" }}>
                    <div>
                      <Rating
                        name="read-only"
                        value={productDetails.customer_reviews.rating}
                        readOnly
                        precision={0.5}
                      />
                    </div>
                    <div
                      style={{
                        borderRight: "1px solid #FC68A2",
                        marginRight: "22px",
                        marginLeft: "22px"
                      }}></div>
                    <div>
                      <span style={{ color: "#FC68A2", fontSize: "16px" }}>
                        {productDetails.customer_reviews.reviews} Review
                      </span>
                    </div>
                  </Grid>
                ) : (
                  ""
                )
              ) : (
                ""
              )}
              <div>
                <span
                  style={{
                    textTransform: "capitalize",
                    fontSize: "24px",
                    fontWeight: 600,
                    marginBottom: "8px"
                  }}>
                  $ {price}
                </span>
              </div>
              <Grid container spacing={2}>
                <Grid item xs={4} sm={4} md={3}>
                  <InputFieldHeading label={"Select Size"} />
                </Grid>
                <Grid item xs={6}>
                  <SizeChart product_id={productDetails?.id} />
                </Grid>
              </Grid>
              <Grid container spacing={2}>
                {sizeList ? (
                  sizeList.length ? (
                    sizeList.map((size, index) => (
                      <Grid Item key={index}>
                        <div
                          onClick={() => handleSizeChange(productDetails.id, size.size_id)}
                          style={{
                            height: "60px",
                            width: "60px",
                            borderRadius: "28px",
                            backgroundColor: sizeId === size.size_id ? "#FC68A2" : "#F4F7FD",
                            marginTop: "20px",
                            marginLeft: "10px",
                            cursor: "pointer",
                            textAlign: "center"
                          }}>
                          <span
                            style={{
                              position: "relative",
                              top: "30%",
                              fontSize: "16px",
                              fontWeight: 600,
                              textTransform: "capitalize",
                              color: sizeId === size.size_id ? "#FFFFFF" : "#242424"
                            }}>
                            {size.title.substring(0, 3)}
                          </span>
                        </div>
                      </Grid>
                    ))
                  ) : (
                    <Grid item>
                      <span style={{ fontSize: "14px" }}>No Size Available</span>
                    </Grid>
                  )
                ) : (
                  <Grid item>
                    <span style={{ fontSize: "14px" }}>No Size Available</span>
                  </Grid>
                )}
              </Grid>
              <Grid item>
                <InputFieldHeading label="Select Color " />
              </Grid>
              <Grid container spacing={3}>
                {variantList ? (
                  variantList.length ? (
                    <div
                      style={{
                        display: "flex",
                        borderRadius: "24px",
                        marginTop: "20px",
                        marginLeft: "16px",
                        cursor: "pointer",
                        border: "1.4px solid #DFE7F5 "
                      }}>
                      {variantList.map((variantsColour, index) => (
                        <Grid item key={index}>
                          <div
                            title={variantsColour.variant_colour.name}
                            onClick={() =>
                              handleVariantChange(
                                productDetails.id,
                                variantsColour.id,
                                variantsColour.variant_colour.id,
                                variantsColour.cover_image_url,
                                variantsColour.variant_images
                              )
                            }
                            style={{
                              height: "42px",
                              width: "42px",
                              borderRadius: "28px",
                              backgroundColor: `${variantsColour.variant_colour.hex_code}`,
                              margin: "3px 12px 3px 12px",
                              cursor: "pointer"
                            }}>
                            {variantsColour.id === variantId ? (
                              <CheckCircleOutlineRounded
                                style={{
                                  fontSize: "xx-large",
                                  color: "#FFFFFF",
                                  marginTop: "5px",
                                  marginLeft: "5px"
                                }}
                              />
                            ) : (
                              ""
                            )}
                          </div>
                        </Grid>
                      ))}
                    </div>
                  ) : (
                    <Grid item>
                      <span style={{ fontSize: "14px" }}>No Variant Available</span>
                    </Grid>
                  )
                ) : (
                  <Grid item>
                    <span style={{ fontSize: "14px" }}>No Variant Available</span>
                  </Grid>
                )}
              </Grid>

              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                <Typography sx={{ fontWeight: 600 }}>Quantity</Typography>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ border: "1px solid var(--color-border)", borderRadius: 2 }}>
                  <IconButton
                    aria-label="Decrease quantity"
                    disabled={Number(quantity) <= 1}
                    onClick={() => setQuantity(Math.max(1, Number(quantity || 1) - 1))}>
                    <RemoveRounded />
                  </IconButton>
                  <Typography
                    aria-live="polite"
                    sx={{ minWidth: 34, textAlign: "center", fontWeight: 600 }}>
                    {Number(quantity) || 1}
                  </Typography>
                  <IconButton
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(Math.min(99, Number(quantity || 1) + 1))}>
                    <AddRounded />
                  </IconButton>
                </Stack>
              </Stack>

              <Grid container spacing={2} mt={1} mb={2}>
                <Grid item xs={12} sm={12} md={6} lg={6}>
                  {cartFlag === true || itemExist === true ? (
                    <Button
                      variant="contained"
                      color="primary"
                      style={{ height: 52 }}
                      fullWidth
                      startIcon={<Image alt="cart" src={cartIcon} />}
                      onClick={() => router.push("/user/cart")}>
                      Go To Cart
                    </Button>
                  ) : (
                    <Button
                      disabled={sizeFlag && colorFlag && !isClicked ? false : true}
                      variant="contained"
                      color="primary"
                      style={{ height: 52 }}
                      fullWidth
                      startIcon={<Image alt="cart" src={cartIcon} />}
                      onClick={
                        sizeFlag && colorFlag ? () => handleSaveToCart(Number(quantity) || 1) : null
                      }>
                      Add To Cart
                    </Button>
                  )}
                </Grid>
                <Grid item xs={12} sm={12} md={6} lg={6}>
                  <Button
                    onClick={() => handleChangewishList(productDetails.id)}
                    startIcon={<Image alt="wishlist" src={wishlist ? Wishlisted : Wishlist} />}
                    variant="outlined"
                    size="large"
                    fullWidth
                    color="secondary"
                    style={{ height: "52px", borderRadius: "8px" }}>
                    {wishlist ? "Remove from Wishlist" : "Add To wishlist"}
                  </Button>
                </Grid>
              </Grid>

              <Divider />
              <Grid container justifyContent="space-between" mb={3}>
                <Grid item xs={12} md={6} mt={2}>
                  <Typography
                    className={classes.header}
                    style={{
                      fontSize: "24px",
                      fontWeight: 600
                    }}>
                    Product Detail
                  </Typography>
                </Grid>
              </Grid>
              <Grid item mb={2}>
                <Typography className={classes.Heading}>Product Details</Typography>
                <Typography className={classes.SubHeading}>{productDetails.description}</Typography>
              </Grid>
              <Grid container style={{ marginBottom: "23.5px" }} spacing={2}>
                <Grid item xs={6}>
                  <Typography className={classes.Heading}>Product Type</Typography>
                  <Typography className={classes.SubHeading}>
                    {productDetails.product_type}
                  </Typography>
                </Grid>
                {productDetails.tags ? (
                  <Grid item xs={12} md={6}>
                    <Typography className={classes.Heading}>Product Tags</Typography>
                    <Typography className={classes.SubHeading}>
                      {productDetails.tags.join(", ")}
                    </Typography>
                  </Grid>
                ) : (
                  ""
                )}
              </Grid>
              <Divider />
              <Grid container mt={1} spacing={2}>
                <Grid item xs={12} md={6}>
                  <Grid container spacing={1}>
                    <Grid item>
                      <span className={classes.Heading}>Product Id:</span>
                    </Grid>
                    <Grid item>
                      <span className={classes.Heading}>
                        {productDetails.product_code ? productDetails.product_code : "N/A"}
                      </span>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography className={classes.Heading}>Product Category</Typography>
                  <Grid
                    className={classes.Cat_Link}
                    onClick={() =>
                      router.push({
                        pathname: `/user/productDetails/category`,
                        query: {
                          cat_name: productDetails.category,
                          cat_id: productDetails.parent_category
                        }
                      })
                    }>
                    <Typography className={classes.Link_text}>{productDetails.category}</Typography>
                  </Grid>
                </Grid>
              </Grid>

              <br />
              <br />
            </Grid>
          </Grid>
        </Grid>
        <SimilarProductCarousal
          product_id={productDetails?.id}
          history={router}
          parentCategoryId={productDetails?.parent_category}
          parentCategoryTitle={productDetails.category}
        />
        {productDetails?.id && (
          <AverageRating
            product_id={productDetails?.id}
            productTitle={productDetails.title}
            is_purchased={productDetails.is_purchased}
            fetchProductDetails={fetchProductDetails}
          />
        )}
      </Box>
    </React.Fragment>
  )
}

export default ProductDetails
