import React from "react"
import { useStyles } from "@local/styles/ordersStyles"
import { Grid, Typography } from "@mui/material"
import { convertDateFormat } from "@local/helpers/app-dates/dates"

const RefundDetails = ({ data }) => {
  const { amount, refund_date, refund_id, status } = data
  const styles = useStyles()
  const date = refund_date ? convertDateFormat(refund_date) : convertDateFormat(new Date())
  return (
    <React.Fragment>
      <Grid container direction="column" ml={2} className={styles.promo_card}>
        <Grid item mb={4}>
          <Typography variant="h4" className={styles.side_header}>
            {`Refund Details`}
          </Typography>
        </Grid>
        {/* Refund Date */}
        <Grid item container justifyContent="space-between" className={styles.sub_total}>
          <Grid item>
            <Typography variant="h4" className={styles.payment_text}>
              {`Refund Date`}
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4" className={styles.payment_amount}>
              {date || "N/A"}
            </Typography>
          </Grid>
        </Grid>
        {/* Amount */}
        <Grid item container justifyContent="space-between" className={styles.shipping}>
          <Grid item>
            <Typography variant="h4" className={styles.payment_text}>
              Amount
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4" className={styles.payment_amount}>
              {amount ? `$${amount.toLocaleString()}` : "N/A"}
            </Typography>
          </Grid>
        </Grid>
        {/* Transaction id */}
        <Grid item container justifyContent="space-between" className={styles.shipping}>
          <Grid item>
            <Typography variant="h4" className={styles.payment_text}>
              Transaction Id
            </Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="h4" className={styles.payment_amount}>
              {refund_id ? `${refund_id}` : "N/A"}
            </Typography>
          </Grid>
        </Grid>
        {/* Status */}
        <Grid item container justifyContent="space-between" pt={2}>
          <Grid item>
            <Typography variant="h4" className={styles.total_text}>
              Payment Status
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4" className={styles.total_text}>
              {status ? `${status}` : "N/A"}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default RefundDetails
