import { React, useEffect, useState } from "react"
import { Box, Breadcrumbs, Container, Grid, Link, Rating, Typography } from "@mui/material"
import Image from "next/image"
import AllReview from "@local/components/productsComponents/allReview"
import { makeStyles } from "@mui/styles"
import { Toast } from "@local/helpers/toasts/toastHelper"
import Loader from "@local/components/Loader/Loader"
import networkManager from "@local/network/core/networkManager"
import { API } from "@local/network/core"
import { useRouter } from "next/router"

const ViewAllReview = () => {
  const [id, setId] = useState()
  const [productDetails, setProductDeatails] = useState({})
  const [loading, setLoading] = useState(false)
  const [coverImage, setCoverImage] = useState(null)
  const [reviewAdded, setReviewAdded] = useState(false)
  const router = useRouter()

  const newReviewAddedFalse = () => {
    setReviewAdded(false)
  }

  const fetchProductDetails = async (ID) => {
    setLoading(true)
    const instance = networkManager(API.PRODUCTS.PRODUCT_DETAILS)
    const resp = await instance.request({}, [ID])
    try {
      if (resp.success) {
        setLoading(false)
        setProductDeatails(resp.data)
        setCoverImage(resp.data.cover_image_url ? resp.data.cover_image_url : "")
      }
    } catch (e) {
      if (e.data.error) {
        if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
          Toast.error(e.data.error.message[0])
        }
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const urlSearchParams = new URLSearchParams(window.location.search)

    const ID = urlSearchParams.get("ID")
    setId(ID)
    if (ID) {
      fetchProductDetails(ID)
    }
    window.scrollTo(0, 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const classes = useStyles()
  return (
    <Container maxWidth="xl">
      {loading && <Loader />}
      <Box mx={8} mb={10}>
        <Breadcrumbs aria-label="breadcrumb">
          <Grid
            item
            style={{ textDecoration: "none", color: "#242424" }}
            onClick={() => router.push("/user/dashboard")}>
            <Typography className={classes.Link}>Home</Typography>
          </Grid>
          <Grid
            item
            style={{ textDecoration: "none", color: "#242424" }}
            onClick={() => router.push(`/user/productDetails/${id}`)}>
            <Typography className={classes.Link}>{productDetails.title}</Typography>
          </Grid>
          <Grid item style={{ textDecoration: "none", color: "#242424" }}>
            <Typography className={classes.Link}>All Reviews</Typography>
          </Grid>
        </Breadcrumbs>
        <br />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={5} lg={5} xl={4}>
            <Link
              style={{ textDecoration: "none", color: "#242424" }}
              to={
                productDetails.is_custom_product
                  ? "/custom-product-details/" +
                    `${productDetails.parent_category}/` +
                    `${productDetails.id}`
                  : "/product-details/" +
                    `${productDetails.parent_category}/` +
                    `${productDetails.id}`
              }>
              <Grid container direction="coloumn">
                <Grid item xs={12} sm={12} md={11} lg={11} xl={10}>
                  {coverImage ? (
                    <div className={classes.Image}>
                      <Image
                        className={classes.SRC}
                        src={coverImage}
                        alt="cover"
                        width={100}
                        height={100}
                      />
                    </div>
                  ) : null}
                </Grid>
                <Grid item>
                  <Typography className={classes.Title}>{productDetails.title}</Typography>
                </Grid>
                {productDetails.customer_reviews ? (
                  <Grid container>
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
                )}

                <Grid item>
                  <Typography
                    style={{
                      fontWeight: 600,
                      fontSize: "24px",
                      marginTop: "20px"
                    }}>
                    $ {productDetails.price}
                  </Typography>
                </Grid>
              </Grid>
            </Link>
          </Grid>
          {id && (
            <Grid item xs={12} sm={12} md={7} lg={7} xl={8}>
              <AllReview
                product_id={id}
                viewAllButtonHide={true}
                reviewAdded={reviewAdded}
                newReviewAddedFalse={newReviewAddedFalse}
              />
            </Grid>
          )}
        </Grid>
      </Box>
    </Container>
  )
}

export default ViewAllReview

const useStyles = makeStyles({
  Link: {
    "&:hover": {
      color: "#fc68a2"
    },
    textTransform: "capitalize",
    fontWeight: 500,
    fontSize: "10px",
    textDecoration: "none",
    cursor: "pointer"
  },
  Image: {
    margin: "0px 10px 10px 0px",
    maxHeight: "550px",
    maxWidth: "620px",
    borderRadius: "8px",
    border: "1px solid #DFE7F5"
  },
  SRC: {
    height: "100%",
    width: "100%",
    borderRadius: "8px"
  },
  Title: {
    fontWeight: 600,
    fontSize: "24px",
    textTransform: "capitalize",
    marginBottom: "20px",
    marginTop: "20px"
  }
})
