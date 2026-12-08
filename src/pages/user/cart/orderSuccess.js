import PrimaryButton from "@local/components/Buttons/PrimaryButton"
import ErrorPage from "@local/components/ErrorPage"
import PaymentDetails from "@local/components/cartComponents/PaymentDetails"
import { convertDateFormat, getLocalTime } from "@local/helpers/app-dates/dates"
import { capitalizeStr } from "@local/helpers/textUtils"
import { Button, Grid, Typography } from "@mui/material"
import Image from "next/image"
import React, { useEffect } from "react"
import GreenTick from "@local/assets/images/icons/green-tick.svg"
import { useRouter } from "next/router"
import { useStyles } from "@local/styles/cartStyles"
import { useSelector } from "react-redux"
import { UserState } from "@local/redux/dispatcher/UserState"

const OrderSuccess = () => {
  const router = useRouter()
  const styles = useStyles()
  const order = useSelector((state) => state?.app?.orderDetails)

  let date, localTime, card_brand, card_last_no
  if (order) {
    date = convertDateFormat(order?.order_data?.order_date)
    const db_time = order?.order_data?.order_time
    localTime = getLocalTime(`${date}, ${db_time}`)
    card_brand =
      order?.order_data?.stripe_transaction_info?.latest_charge?.payment_method_details?.card?.brand
    card_last_no =
      order?.order_data?.stripe_transaction_info?.latest_charge?.payment_method_details?.card?.last4
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    UserState.cart_count(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {order ? (
        <div className={styles.order_success}>
          <Grid container justifyContent="center" alignItems="center" mb={6}>
            <Grid item>
              <Image src={GreenTick} alt="success" className={styles.greenTick} />
            </Grid>
            <Grid item justifyContent="center" className={styles.order_header_box}>
              <Typography variant="h3" className={styles.order_header}>
                Your order has been placed!
              </Typography>
              <div className={styles.rectangle}></div>
            </Grid>
          </Grid>
          <Grid container className={styles.order_box}>
            <Grid item container direction="column">
              {/* Order Details */}
              <Grid item container className={styles.order_details}>
                <Grid container mb={3}>
                  <Typography variant="h4" className={styles.side_header}>
                    Order Details
                  </Typography>
                </Grid>
                <Grid container>
                  {/* Order Date */}
                  <Grid item xs={12} sm={4} md={4} lg={4} mb={1}>
                    <Typography variant="h4" className={styles.label}>
                      Order Date
                    </Typography>
                    <Typography variant="h4" className={styles.content}>
                      {`${date}, ${localTime}`}
                    </Typography>
                  </Grid>
                  {/* Phone Number */}
                  <Grid item xs={12} sm={4} md={4} lg={4} mb={1}>
                    <Typography variant="h4" className={styles.label}>
                      Phone Number
                    </Typography>
                    <Typography variant="h4" className={styles.content}>
                      {`${order?.order_data?.shipping_address?.country_code}-${order?.order_data?.shipping_address?.phone}`}
                    </Typography>
                  </Grid>
                  {/* Payment Method */}
                  <Grid item xs={12} sm={4} md={4} lg={4} mb={1}>
                    <Typography variant="h4" className={styles.label}>
                      Payment Method
                    </Typography>
                    <Typography variant="h4" className={styles.content}>
                      {`${capitalizeStr(card_brand) || "Visa"} ************${
                        card_last_no || "****"
                      } `}
                    </Typography>
                  </Grid>
                  {/* Delivery Address */}
                  <Grid item xs={12} sm={6} md={6} className={styles.delivery_address}>
                    <Typography variant="h4" className={styles.label}>
                      Delivery Address
                    </Typography>
                    <Grid
                      item
                      className={
                        styles.content
                      }>{`${order?.order_data?.shipping_address?.address_one},`}</Grid>
                    <Grid
                      item
                      className={
                        styles.content
                      }>{`${order?.order_data?.shipping_address?.address_two}`}</Grid>
                    <Grid
                      item
                      className={
                        styles.content
                      }>{`${order?.order_data?.shipping_address?.city}, ${order?.order_data?.shipping_address?.state}`}</Grid>
                    <Grid
                      item
                      className={
                        styles.content
                      }>{`${order?.order_data?.shipping_address?.country}, ${order?.order_data?.shipping_address?.zip_code}`}</Grid>
                  </Grid>
                </Grid>
              </Grid>
              {/* Order items */}
              <Grid item container>
                {order?.order_items?.map((data, index) => (
                  <Grid key={index} container className={styles.order_card}>
                    {/* Particular designer orders */}
                    <Grid container item xs={12} sm={8} direction="column">
                      {/* Order-no */}
                      <Grid item className={styles.header_content}>
                        <Typography
                          variant="h4"
                          className={
                            styles.side_header
                          }>{`Order Id: #${order?.order_data?.unique_order_id}`}</Typography>
                      </Grid>
                      {/* Total Price */}
                      <Grid item container>
                        <Typography variant="h4" className={styles.order_info_label}>
                          {`Total Price: `}
                        </Typography>
                        <Typography className={styles.order_info_content}>
                          {`$${data?.price || "N/A"}`}
                        </Typography>
                      </Grid>
                      {/* No of Items */}
                      <Grid item container>
                        <Typography variant="h4" className={styles.order_info_label}>
                          {`No of items: `}
                        </Typography>
                        <Typography className={styles.order_info_content}>
                          {`${data?.quantity || "N/A"}`}
                        </Typography>
                      </Grid>
                    </Grid>
                    {/* View Order Details */}
                    <Grid item xs={12} sm={4} container justifyContent="flex-end">
                      <div
                        onClick={() =>
                          router.push({
                            pathname: `/user/orders/online-order-details`,
                            query: {
                              ID: order?.order_data?.id
                            }
                          })
                        }>
                        <Button className={styles.outline_btn} wide size="large">
                          <Typography variant="h4" className={styles.side_header}>
                            View details
                          </Typography>
                        </Button>
                      </div>
                    </Grid>
                  </Grid>
                ))}
              </Grid>
              {/* Continue Shopping btn */}
              <Grid container justifyContent="center">
                <PrimaryButton
                  className={styles.dashboard_btn}
                  type="submit"
                  fullWidth
                  onClick={() => router.push("/user/dashboard")}>
                  <Typography variant="h4" className={styles.side_header}>
                    Continue Shopping
                  </Typography>
                </PrimaryButton>
              </Grid>
            </Grid>
            {/* Payment Summary */}
            <Grid item container direction="column" xs={12}>
              <PaymentDetails data={order?.order_data} hideButton={true} title="Payment Summary" />
            </Grid>
          </Grid>
        </div>
      ) : (
        <ErrorPage />
      )}
    </React.Fragment>
  )
}

export default OrderSuccess
