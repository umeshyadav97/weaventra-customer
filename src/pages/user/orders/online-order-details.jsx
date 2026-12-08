import ChipButton from "@local/components/Buttons/ChipButton"
import LoaderContent from "@local/components/Loader/LoaderContent"
import useOnlineOrderDetailsController from "@local/controllers/privateControllers/orders/onlineOrder.details.controller"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useStyles } from "@local/styles/ordersStyles"
import {
  Box,
  Button,
  Divider,
  Grid,
  Step,
  StepConnector,
  StepLabel,
  Stepper,
  Typography
} from "@mui/material"
import clsx from "clsx"
import { useRouter } from "next/router"
import React, { useEffect } from "react"
import CompleteIcon from "@local/assets/images/icons/stepper-done.svg"
import { getFormattedDate, getNewerDateDays } from "@local/helpers/app-dates/dates"
import { makeStyles, withStyles } from "@mui/styles"
import Image from "next/image"
import CancelOrder from "@local/components/orderComponents/CancelOrder"
import { useState } from "react"
import RefundDetails from "@local/components/orderComponents/RefundDetails"
import PaymentDetails from "@local/components/cartComponents/PaymentDetails"
import { capitalize } from "@local/helpers/textUtils"
import AddNewReview from "@local/components/productsComponents/AddNewReview"

const OnlineOrderDetails = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const {
    loading,
    record,
    steps,
    date,
    statusColor,
    activeStep,
    openCancelOrder,
    payment,
    InvoiceData,
    handleInvoiceDownload,
    setOpenCancelOrder,
    fetchRecord
  } = useOnlineOrderDetailsController()
  const [id, setId] = useState()
  const router = useRouter()
  const styles = useStyles()

  const navigate = (route) => {
    router.push(route)
  }

  useEffect(() => {
    if (isLoggedIn) {
      const urlSearchParams = new URLSearchParams(window?.location?.search)
      const ID = urlSearchParams.get("ID")
      setId(ID)
      fetchRecord(ID)
      handleInvoiceDownload(ID)
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line
  }, [])
  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      {loading ? (
        <LoaderContent />
      ) : (
        <Grid container className={styles.order_detail}>
          {/* Back button */}
          <Grid container item>
            <Typography
              variant="h4"
              className={styles.back_button}
              onClick={() => navigate("/user/orders")}>
              Back to orders
            </Typography>
          </Grid>
          {/* Heading */}
          <Grid container alignItems="center" mt={2} className={styles.detail_header}>
            <Grid item xs={12} sm={10}>
              <Grid container className={styles.order_detail_header}>
                {/* Order-no */}
                <Grid item className={styles.center_align}>
                  <Typography variant="h4" className={styles.order_details_sideHeader}>
                    #{`${record?.unique_order_id}`}
                  </Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Order Type */}
                <Grid item className={styles.center_align}>
                  <Typography className={styles.total_text}>{`Online`}</Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Date of Order */}
                <Grid item className={styles.center_align}>
                  <Typography className={styles.header_content}>{`Date: ${date}`}</Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Total Price */}
                <Grid item className={styles.center_align}>
                  <Typography className={styles.header_content}>{`Total Price: $${
                    record?.total_amount ? record?.total_amount?.toLocaleString() : 0
                  }`}</Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Status */}
                <Grid item style={{ alignSelf: "center" }}>
                  <ChipButton
                    color={statusColor}
                    textColor="#242424"
                    label={
                      record.order_status === "IN_PROGRESS"
                        ? "In Progress"
                        : capitalize(record?.order_status)
                    }
                  />
                </Grid>
              </Grid>
            </Grid>
            {/* Cancel Btn */}
            <Grid item xs={12} sm={2}>
              <Grid container justifyContent="flex-end">
                {(record?.order_status === "PENDING" || record?.order_status === "ACCEPTED") && (
                  <Button
                    issecondary
                    size="large"
                    onClick={() => setOpenCancelOrder(true)}
                    className={`${styles.cancel_btn} ${styles.outline_sec_btn}`}>
                    <Typography variant="h4" className={styles.cancel_btn_text}>
                      Cancel
                    </Typography>
                  </Button>
                )}
              </Grid>
            </Grid>
          </Grid>
          {/* Order-Details */}
          <Grid item container justifyContent="space-between" className={styles.order_detail_box}>
            <Grid item container className={styles.order_list}>
              {/* Stepper */}
              {record?.order_status === "SHIPPED" ||
              record?.order_status === "PENDING" ||
              record?.order_status === "ACCEPTED" ||
              record?.order_status === "IN_PROGRESS" ? (
                <Grid container item className={styles.stepper}>
                  <Stepper
                    alternativeLabel
                    activeStep={activeStep}
                    connector={<QontoConnector />}
                    className={styles.stepper_div}>
                    {steps.map((item) => (
                      <Step key={item?.label}>
                        <StepLabel StepIconComponent={QontoStepIcon}>
                          <Typography variant="h4" className={styles.cancel_btn_text}>
                            {item?.label}
                          </Typography>
                          <Typography variant="h4" className={styles.status_time}>
                            {item?.date}
                          </Typography>
                          <Typography variant="h4" className={styles.status_time}>
                            {item?.time}
                          </Typography>
                          {item.label === "Shipped" &&
                            record.order_status === "SHIPPED" &&
                            record.tracking_url && (
                              <Grid item onClick={() => navigate(record?.tracking_url)}>
                                <Typography variant="h4" className={styles.view_tracking}>
                                  Tracking Link
                                </Typography>
                              </Grid>
                            )}
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </Grid>
              ) : null}
              {(record?.order_status === "SHIPPED" ||
                record?.order_status === "PENDING" ||
                record?.order_status === "ACCEPTED" ||
                record?.order_status === "IN_PROGRESS") && (
                <Box mb={2}>
                  <Grid item>
                    <Typography className={styles.total_text}>
                      Expected by{" "}
                      {getFormattedDate(
                        getNewerDateDays(new Date(), record?.max_delivery_days),
                        "mmddyyyy"
                      )}
                    </Typography>
                  </Grid>
                </Box>
              )}
              {/* Order List */}
              <Grid item container>
                {record?.product?.map((item, index) => (
                  <Grid
                    container
                    key={index}
                    className={styles.order_detail_info}
                    item
                    justifyContent="space-between">
                    <Grid container xs={12} sm={9} spacing={2}>
                      {/* Image */}
                      <Grid item>
                        <img
                          className={styles.order_image}
                          src={item?.item_info?.product_details?.cover_image_url}
                          alt={`${index}-img`}
                        />
                      </Grid>
                      <Grid item>
                        <Grid container direction="column">
                          {/* Product Name */}
                          <Grid item mb={1}>
                            <Grid container justifyContent="space-between" spacing={1}>
                              <Grid item>
                                <Typography className={styles.side_header}>
                                  {item?.item_info?.product_details?.title}
                                </Typography>
                              </Grid>
                              <Grid item>
                                <span className={styles.side_header}>
                                  {`$${item?.price?.toLocaleString()}`}
                                </span>
                              </Grid>
                            </Grid>
                          </Grid>
                          {/* Product Size */}
                          <Grid item>
                            <Grid container justifyContent="space-between">
                              <Grid item xs={7}>
                                <Typography variant="h4" className={styles.order_info_label}>
                                  {`Size: `}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography className={styles.order_info_content}>
                                  {`${item?.item_info?.selected_size || "N/A"}`}
                                </Typography>
                              </Grid>
                            </Grid>
                          </Grid>
                          {/* Color */}
                          <Grid item>
                            <Grid container justifyContent="space-between">
                              <Grid item xs={7}>
                                <Typography variant="h4" className={styles.order_info_label}>
                                  {`Color: `}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography className={styles.order_info_content}>
                                  {`${item?.item_info?.colour || "N/A"}`}
                                </Typography>
                              </Grid>
                            </Grid>
                          </Grid>
                          {/* Quantity */}
                          <Grid item>
                            <Grid container justifyContent="space-between">
                              <Grid item xs={7}>
                                <Typography variant="h4" className={styles.order_info_label}>
                                  {`Quantity: `}
                                </Typography>
                              </Grid>
                              <Grid item xs={5}>
                                <Typography className={styles.order_info_content}>
                                  {`${item?.item_info?.quantity || "1"}`}
                                </Typography>
                              </Grid>
                            </Grid>
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                    {/*Add new Review*/}
                    {record.order_status === "DELIVERED" && item.product?.is_purchased ? (
                      <Grid item xs={12} sm={3} className={styles.review_btn_1}>
                        <AddNewReview
                          buttonTypeBlack={false}
                          product_id={item?.item_info?.product}
                          productTitle={item?.item_info?.product_details?.title}
                          fetchRecord={fetchRecord}
                        />
                      </Grid>
                    ) : null}
                  </Grid>
                ))}
              </Grid>
              {/* Cancel Reason */}
              {record.order_status === "CANCELLED" && (
                <Grid container direction="column" item className={styles.cancel_reason}>
                  <Grid item>
                    <Typography variant="h4" className={styles.order_info_label}>
                      Reasons for cancellation
                    </Typography>
                  </Grid>
                  <Grid item>
                    {record.cancel_reason?.other_reason ? (
                      <Typography variant="h4" className={styles.header_content}>
                        {record?.cancel_reason?.other_reason}
                      </Typography>
                    ) : (
                      <Typography variant="h4" className={styles.header_content}>
                        {record?.cancel_reason?.reason}
                      </Typography>
                    )}
                  </Grid>
                </Grid>
              )}
            </Grid>
            <Grid container spacing={2} className={styles.shipping_payment}>
              {/* Address Details */}
              <Grid item>
                <Grid container direction="column" className={styles.address_box}>
                  <Grid item p={3}>
                    <Typography variant="h4" className={styles.side_header}>
                      Shipping Details
                    </Typography>
                  </Grid>
                  <Grid item container direction="column" className={styles.shipping_grid}>
                    {/* Shipping Name */}
                    <Grid item container className={styles.shipping_detail}>
                      <Grid item>
                        <div className={styles.label}>Customer Name</div>
                        <div className={styles.header_content}>
                          {`${record?.shipping?.first_name} ${record?.shipping?.last_name}`}
                        </div>
                      </Grid>
                    </Grid>
                    {/* Shipping phone number */}
                    <Grid item container className={styles.shipping_detail}>
                      <Grid item>
                        <div className={styles.label}>Phone Number</div>
                        <div className={styles.header_content}>
                          {record?.shipping?.phone
                            ? `${record?.shipping?.country_code} - ${record?.shipping?.phone}`
                            : "N/A"}
                        </div>
                      </Grid>
                    </Grid>
                    {/* Delivery address */}
                    <Grid item container className={styles.shipping_detail}>
                      <Grid item>
                        <div className={styles.label}>Delivery Address</div>
                        <div className={styles.header_content}>
                          {`${record?.shipping?.address_one}, ${record?.shipping?.address_two}, ${record?.shipping?.city}, ${record?.shipping?.state}, ${record?.shipping?.country}, ${record?.shipping?.zip_code}`}
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              {/* Shipping details */}
              <Grid item>
                <Grid container className={styles.payment_details}>
                  <PaymentDetails
                    data={payment}
                    hideButton={true}
                    title="Payment Summary"
                    totalText="Amount Paid"
                    handleInvoiceDownload={handleInvoiceDownload}
                    Invoice={true}
                    InvoiceData={InvoiceData}
                  />
                </Grid>
              </Grid>
              {/* Refund Details */}
              {record.order_status === "CANCELLED" || record.order_status === "REJECTED" ? (
                <Grid container className={styles.payment_details}>
                  <RefundDetails data={record?.refund} />
                </Grid>
              ) : null}
            </Grid>
          </Grid>
          <CancelOrder
            open={openCancelOrder}
            title="Cancel Order"
            handleClose={() => setOpenCancelOrder(false)}
            ID={id}
          />
        </Grid>
      )}
    </React.Fragment>
  )
}

const QontoConnector = withStyles({
  alternativeLabel: {
    top: 10,
    left: "calc(-50% + 8px)",
    right: "calc(50% + 8px)"
  },
  active: {
    "& $line": {
      borderColor: "#fc68a2"
    }
  },
  completed: {
    "& $line": {
      borderColor: "#fc68a2",
      fontWeight: 600
    }
  },
  line: {
    borderColor: "#eaeaf0",
    borderTopWidth: 2,
    borderRadius: 1
  }
})(StepConnector)

const useQontoStepIconStyles = makeStyles({
  root: {
    color: "#eaeaf0",
    display: "flex",
    height: 22,
    alignItems: "center"
  },
  active: {
    color: "#fc68a2",
    zIndex: 5
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: "50%",
    backgroundColor: "currentColor"
  },
  completed: {
    color: "#fc68a2",
    zIndex: 5,
    fontSize: 18,
    fontWeight: 600
  }
})

function QontoStepIcon(props) {
  const classes = useQontoStepIconStyles()
  const { active, completed } = props

  return (
    <div
      className={clsx(classes.root, {
        [classes.active]: active
      })}>
      {completed || active ? (
        <Image src={CompleteIcon} alt="complete" />
      ) : (
        <div className={classes.circle} />
      )}
    </div>
  )
}

export default OnlineOrderDetails
