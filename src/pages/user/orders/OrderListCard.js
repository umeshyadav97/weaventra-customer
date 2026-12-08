import { Button, Grid, Typography } from "@mui/material"
import React from "react"
import { useStyles } from "../../../styles/ordersStyles"
import useOnlineOrdersController from "@local/controllers/privateControllers/orders/onlineOrders.controller"
import { convertDateFormat } from "@local/helpers/app-dates/dates"
import ChipButton from "@local/components/Buttons/ChipButton"
import { capitalizeStr } from "@local/helpers/textUtils"

const OrderListCard = ({ data, viewDetail }) => {
  const { mobileScreen, mdScreen, getStatusColor, getColor } = useOnlineOrdersController()
  const styles = useStyles()
  const COLOR = getStatusColor(data?.order_status)
  const ORDER_STATUS =
    data?.order_status === "IN_PROGRESS" ? "In Progress" : capitalizeStr(data?.order_status)
  const STATUSCOLOR = getColor(data?.order_status)

  return (
    <React.Fragment>
      <Grid container item className={styles.order_card}>
        {/* Order-no & Status */}
        <Grid container direction={mdScreen ? "row" : "column"} className={styles.card_column}>
          <Grid item>
            <span className={mobileScreen ? styles.side_header : styles.card_label}>
              {`ORDER `}
            </span>
            <span className={styles.side_header}>#{data?.unique_order_id}</span>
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
            <span className={styles.card_content}>{convertDateFormat(data?.created_at)}</span>
          </Grid>
          <Grid item>
            <span className={styles.card_label}>{`Total Price:`}</span>
            <span className={styles.card_content}>{`$${data?.total_amount}`}</span>
          </Grid>
        </Grid>
        {/* No of items & Designer */}
        <Grid container direction="column" justifyContent="space-between" sx={styles.card_column}>
          <Grid item>
            <span className={styles.card_label}>{`No. of Items:`}</span>
            <span className={styles.card_content}>{data?.product_count}</span>
          </Grid>
          {/* View details btn */}
          <Grid item>
            <Button className={styles.shop_now_btn} onClick={viewDetail}>
              <Typography variant="h4" className={styles.card_label}>
                View details
              </Typography>
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default OrderListCard
