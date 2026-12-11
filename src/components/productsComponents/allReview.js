import useRatingController from "@local/controllers/products-controllers/rating-controller"
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogTitle,
  Grid,
  Rating,
  Select,
  Typography
} from "@mui/material"
import React, { useEffect, useState } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "../Loader/PaginationLoader"
import { makeStyles } from "@mui/styles"
import Image from "next/image"
import moment from "moment"
import likeIcon from "@local/assets/images/icons/like.svg"
import likeIconSelected from "@local/assets/images/icons/like-filled.svg"
import { NetworkManager } from "@local/network/core"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { useRouter } from "next/router"
import { APIRouter } from "@local/network/core/httpHelper"

const AllReview = (props) => {
  const {
    isLoggedIn,
    setSortValue,
    sortValue,
    fetchAllReview,
    count,
    allReview,
    fetchMoreReviewData,
    loading,
    hasMore
  } = useRatingController()
  const router = useRouter()
  const classes = useStyles()
  const productId = props.product_id

  useEffect(() => {
    fetchAllReview(productId)
    props.newReviewAddedFalse()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.reviewAdded])

  useEffect(() => {
    fetchAllReview(productId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue])

  const handleSort = (e) => {
    setSortValue(e)
  }

  const loginRoute = () => {
    router.push("/auth/login")
  }

  return (
    <React.Fragment>
      <Box>
        <Grid container spacing={2} justify="space-between">
          <Grid item>
            <Typography
              style={{
                fontSize: "18px",
                fontWeight: 600
              }}>
              All Reviews ({count})
            </Typography>
          </Grid>

          <Grid item>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 500,
                marginBottom: "8px"
              }}>
              Rating
            </Typography>

            <Select
              id="sort"
              placeholder="Sort By:"
              style={{
                borderRadius: 8,
                backgroundColor: "#F4F7FD"
              }}
              items={[
                { label: "All Stars", value: 0 },
                { label: "5 star", value: 5 },
                { label: "4 star", value: 4 },
                { label: "3 star", value: 3 },
                { label: "2 star", value: 2 },
                { label: "1 star", value: 1 }
              ]}
              value={sortValue}
              onChange={handleSort}
            />
          </Grid>
        </Grid>
        <br />
        {allReview.length > 0 && props.viewAllButtonHide !== true
          ? allReview.slice(0, 2).map((reviewData, index) => {
              return (
                <ReviewCart
                  key={index}
                  data={reviewData}
                  fetchAllReview={fetchAllReview}
                  fetchMoreReviewData={fetchMoreReviewData}
                  isLoggedIn={isLoggedIn}
                  loginRoute={loginRoute}
                  productId={productId}
                />
              )
            })
          : ""}
        {!loading ? (
          allReview.length && props.viewAllButtonHide === true ? (
            <InfiniteScroll
              dataLength={allReview.length} //This is important field to render the next data
              next={fetchMoreReviewData}
              hasMore={hasMore}
              loader={<PaginationLoader />}
              style={{ overflow: "hidden" }}>
              {allReview.map((reviewData, index) => {
                return (
                  <ReviewCart
                    key={index}
                    data={reviewData}
                    fetchAllReview={fetchAllReview}
                    isLoggedIn={isLoggedIn}
                    loginRoute={loginRoute}
                  />
                )
              })}
            </InfiniteScroll>
          ) : (
            ""
          )
        ) : (
          ""
        )}

        {allReview.length > 0 && props.viewAllButtonHide !== true ? (
          <Button
            onClick={() =>
              router.push({
                pathname: `/user/productDetails/review`,
                query: {
                  ID: productId
                }
              })
            }
            variant="contained"
            className={classes.Button}>
            View All
          </Button>
        ) : (
          ""
        )}
        <br />
        <br />
      </Box>
    </React.Fragment>
  )
}

export default AllReview

const ReviewCart = (props) => {
  const classes = useStyles()
  const reviewData = props.data
  const [likeFlag, setLikeFlag] = useState(false)
  //   const [reportedFlag, setReportedFlag] = useState(false);
  const [open, setOpen] = React.useState(false)
  const [dialogTitle, setDialogTitle] = useState("")

  const handleCloseOpen = () => {
    setOpen(false)
  }
  useEffect(() => {
    setLikeFlag(reviewData.is_liked)
    // setReportedFlag(reviewData.is_self_reported);
  }, [reviewData])

  //   const handleChangeReportReview = async (reviewId) => {
  //     if (props.isLoggedIn) {
  //       if (reportedFlag === false) {
  //         try {
  //           const resp = await API.patch(
  //             ENDPOINTS.REPORT_REVIEW + `${reviewId}?report_type=ADD`,
  //             true
  //           );
  //           if (resp.success) {
  //             setReportedFlag(!reportedFlag);
  //             Toast.success(resp.data.message);
  //           }
  //         } catch (e) {
  //           if (e.data.error) {
  //             if (
  //               Array.isArray(e.data.error.message) &&
  //               e.data.error.message.length > 0
  //             ) {
  //               Toast.error(e.data.error.message[0]);
  //             }
  //           }
  //         }
  //       }
  //     } else {
  //       setDialogTitle("report");
  //       setOpen(true);
  //     }
  //   };

  const handleChangeLikeReview = async (reviewId) => {
    if (props.isLoggedIn) {
      if (likeFlag === false) {
        try {
          const payload = {
            like_type: "ADD"
          }
          const instance = new NetworkManager(
            new APIRouter(`/review/customer/like/${reviewId}`, "PATCH")
          )
          const resp = await instance.request({}, payload)
          if (resp.success) {
            setLikeFlag(!likeFlag)
            props.fetchAllReview(props?.productId)
            Toast.success(resp.data.message)
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          }
        }
      } else if (likeFlag === true) {
        try {
          const payload = {
            like_type: "REMOVE"
          }
          const instance = new NetworkManager(
            new APIRouter(`/review/customer/like/${reviewId}`, "PATCH")
          )
          const resp = await instance.request({}, payload)
          if (resp.success) {
            setLikeFlag(!likeFlag)
            props.fetchAllReview(props?.productId)
            Toast.success(resp.data.message)
          }
        } catch (e) {
          if (e.data.error) {
            if (Array.isArray(e.data.error.message) && e.data.error.message.length > 0) {
              Toast.error(e.data.error.message[0])
            }
          }
        }
      }
    } else {
      setDialogTitle("like")
      setOpen(true)
    }
  }

  return (
    <React.Fragment>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={12} md={7} lg={5} xl={5}>
          <Grid container direction="column" justify="center" alignItems="flex-start">
            <Grid container spacing={3}>
              <Grid item>
                <Avatar
                  style={{ height: "60px", width: "60px" }}
                  backgroundColor="#A4B3CC"
                  alt="profile"
                  src={reviewData.customer.profile_picture_url}
                />
              </Grid>
              <Typography
                className="row-center"
                style={{
                  fontSize: "12px",
                  textTransform: "capitalize",
                  fontWeight: 500
                }}>
                {reviewData.customer.first_name + " " + reviewData.customer.last_name}
              </Typography>
            </Grid>

            <Grid item style={{ marginTop: "10px" }}>
              <Rating
                name="read-only"
                value={reviewData.rating ? reviewData.rating : ""}
                readOnly
              />
            </Grid>

            <Grid item>
              <Typography
                style={{
                  fontSize: "16px",
                  marginTop: "10px",
                  wordBreak: "break-word"
                }}>
                {reviewData.review_description
                  ? reviewData.review_description.charAt(0).toUpperCase() +
                    reviewData.review_description.slice(1).toLowerCase()
                  : ""}
              </Typography>
            </Grid>

            <Grid item>
              <Typography
                style={{
                  fontSize: "16px",
                  color: "#A4B3CC",
                  marginTop: "10px"
                }}>
                Reviewed on{" "}
                {reviewData.reviewed_on
                  ? moment(reviewData.reviewed_on).format(" Do MMMM YYYY")
                  : ""}
              </Typography>
            </Grid>
            <Grid container spacing={1} style={{ marginTop: "10px" }}>
              <Grid item>
                <Typography variant="h5" style={{ marginTop: "3px" }}>
                  {reviewData.likes_count}
                </Typography>
              </Grid>
              <Grid item>
                <div className="row-center">
                  <Image
                    onClick={() => handleChangeLikeReview(reviewData.id)}
                    src={reviewData.is_liked ? likeIconSelected : likeIcon}
                    style={{
                      height: "23px",
                      width: "25px",
                      cursor: "pointer"
                    }}
                    alt="like icon"
                    title={reviewData.is_liked ? "Dislike" : "Like"}
                  />
                </div>
              </Grid>
              {reviewData.self_review ? (
                ""
              ) : (
                <Grid item style={{ borderRight: "1px solid #A4B3CC" }}></Grid>
              )}
              {/* <ReportReviewDialog
                reportedFlag={reportedFlag}
                selfReview={reviewData.self_review}
                handleChangeReportReview={() =>
                  handleChangeReportReview(reviewData.id)
                }
              /> */}
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sm={12} md={5} lg={7} xl={7}>
          <Grid container spacing={2} className={classes.ReviewImageContainer} alignItems="center">
            {reviewData.images
              ? reviewData.images.slice(0, 3).map((productImage, index) => {
                  return (
                    <Grid key={index} item>
                      <div
                        style={{
                          height: "180px",
                          maxWidth: "180px",
                          border: "1px solid var(--color-border)",
                          borderRadius: "8px"
                        }}>
                        <Image
                          alt="img"
                          style={{
                            width: "100%",
                            height: "100%",
                            borderRadius: "8px"
                            // objectFit: "cover",
                          }}
                          src={productImage}
                          width={103}
                          height={103}
                        />
                      </div>
                    </Grid>
                  )
                })
              : ""}
          </Grid>
        </Grid>
      </Grid>
      <Grid
        item
        xs={12}
        style={{
          border: "1px dashed var(--color-border)",
          marginBottom: "38.25px",
          marginTop: "38.25px"
        }}></Grid>
      <AlertLoginDialog
        open={open}
        handleCloseOpen={handleCloseOpen}
        loginRoute={props.loginRoute}
        dialogTitle={dialogTitle}
      />
    </React.Fragment>
  )
}

const AlertLoginDialog = (props) => {
  const [open, setOpen] = React.useState(props.open)

  const handleClose = () => {
    setOpen(false)
    props.handleCloseOpen()
  }
  useEffect(() => {
    setOpen(props.open)
  }, [props.open])

  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description">
        <DialogTitle id="alert-dialog-title">
          Please login for {props.dialogTitle} product review
        </DialogTitle>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Close
          </Button>
          <Button onClick={props.loginRoute} color="secondary" autoFocus>
            Login
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

const useStyles = makeStyles((theme) => ({
  Heading: {
    fontSize: "24px",
    fontWeight: 600,
    letterSpacing: 0,
    lineHeight: "40px"
  },

  ReviewImageContainer: {
    justifyContent: "flex-end",
    [theme.breakpoints.down("sm")]: {
      justifyContent: "flex-start"
    }
  },

  SubHeading: {
    color: "var(--color-text-primary)",
    fontSize: "16px",
    fontWeight: 500,
    letterSpacing: 0,
    lineHeight: "24px"
  },
  Button: {
    height: "48px",
    marginTop: "-10px",
    padding: "0px 40px 0px 40px",
    borderRadius: "8px",
    backgroundColor: "var(--color-text-primary)",
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeight: 600,
    "&:hover": {
      background: "var(--color-text-primary)"
    }
  }
}))
