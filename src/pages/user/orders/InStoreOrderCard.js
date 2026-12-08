import { Button, Grid, Typography } from "@mui/material"
import React from "react"
import { useStyles } from "../../../styles/ordersStyles"
import useOnlineOrdersController from "@local/controllers/privateControllers/orders/onlineOrders.controller"
import { convertDateFormat } from "@local/helpers/app-dates/dates"
import ChipButton from "@local/components/Buttons/ChipButton"
import { capitalizeStr, removeUnderScore } from "@local/helpers/textUtils"

const InStoreOrderCard = ({ data, viewDetail }) => {
  const { mobileScreen, mdScreen, getStatusColor, getColor } = useOnlineOrdersController()
  const styles = useStyles()
  const order_date = convertDateFormat(data?.created_at)
  const COLOR = getStatusColor(data?.order_status)
  const ORDER_STATUS =
    data?.order_status === "IN_PROGRESS"
      ? "In Progress"
      : data?.order_status === "REFUND"
      ? "Refunded"
      : data?.order_status === "PARTIAL_REFUND"
      ? "Partial Refunded"
      : removeUnderScore(capitalizeStr(data?.order_status))
  const STATUSCOLOR = getColor(data?.order_status)

  return (
    <React.Fragment>
      <Grid container item className={styles.order_card_store}>
        {/* Order-no & Status */}
        <Grid container direction={mdScreen ? "row" : "column"} className={styles.card_column}>
          <Grid item>
            <span className={mobileScreen ? styles.side_header : styles.card_label}>
              {!mobileScreen && `ORDER `}
            </span>
            <span className={styles.side_header}>#{data?.order_num}</span>
          </Grid>
          <Grid item>
            <ChipButton
              color={COLOR}
              textColor={STATUSCOLOR}
              label={ORDER_STATUS}
              style={{ padding: "7px 16px", fontFamily: "Inter SemiBold" }}
            />
          </Grid>
        </Grid>
        {/* Date & Total Amount of order */}
        <Grid container direction="column" className={styles.card_column}>
          <Grid item>
            <span className={styles.card_label}>{`Date:`}</span>
            <span className={styles.card_content}>{order_date}</span>
          </Grid>
          <Grid item>
            <span className={styles.card_label}>{`Total Price:`}</span>
            <span className={styles.card_content}>{`$${data?.total_amount}`}</span>
          </Grid>
        </Grid>
        {/* Store & Designer Name */}
        <Grid container direction="column" className={styles.card_column}>
          <Grid item>
            <span className={styles.card_label}>{`Store Name:`}</span>
            <span className={styles.card_content}>{data?.store}</span>
          </Grid>
        </Grid>
        <Grid container justifyContent="flex-end" alignItems="center">
          <Button className={styles.shop_now_btn} onClick={viewDetail}>
            <Typography variant="h4" className={styles.card_label}>
              View details
            </Typography>
          </Button>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default InStoreOrderCard
