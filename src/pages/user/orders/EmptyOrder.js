import React from "react"
import EmptyOrderImage from "@local/assets/images/icons/No-orders.svg"
import Image from "next/image"
import { Button, Grid, Typography } from "@mui/material"
import { useStyles } from "../../../styles/ordersStyles"
import useOrderController from "@local/controllers/privateControllers/orders/order.controller"

const EmptyOrder = () => {
  const styles = useStyles()
  const { navigate } = useOrderController()

  return (
    <Grid container item direction="column" alignItems="center" className={styles.empty_orders}>
      <Grid item>
        <Image src={EmptyOrderImage} alt="No Address Found" className={styles.empty_order_image} />
      </Grid>
      <Grid item className={styles.first_line}>
        <Typography variant="h4" className={styles.side_header}>
          No Orders yet!!
        </Typography>
      </Grid>
      <Grid item className={styles.muted_line}>
        <Typography variant="h4" className={styles.muted_text}>
          You dont have any ongoing orders
        </Typography>
      </Grid>
      <Grid item mt={1}>
        <Button className={styles.shop_now_btn} onClick={() => navigate("/")}>
          <Typography variant="h4" className={styles.side_header}>
            Shop Now
          </Typography>
        </Button>
      </Grid>
    </Grid>
  )
}

export default EmptyOrder
