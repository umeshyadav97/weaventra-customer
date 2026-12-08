import { useStyles } from "@local/styles/cartStyles"
import { Breadcrumbs, Button, Grid, Typography } from "@mui/material"
import { useRouter } from "next/navigation"
import React from "react"
import EmptyCartImage from "@local/assets/images/icons/Empty-cart.svg"
import CartRtwItem from "./CartRtwItem"
import Image from "next/image"

const CartListing = ({ record, total, handleChangeQuantity, handleRemoveItem }) => {
  const router = useRouter()
  const styles = useStyles()

  return (
    <React.Fragment>
      <Grid container item style={{ marginBottom: "auto" }}>
        <Breadcrumbs separator="/" aria-label="breadcrumb" className={styles.breadcrumbs}>
          <Typography
            className={styles.breadcrumbs_text}
            onClick={() => router.push("/user/dashboard")}>
            Home
          </Typography>
          <Typography className={styles.breadcrumbs_text}>Cart</Typography>
        </Breadcrumbs>
        <Grid item xs={12}>
          <Typography variant="h4" className={styles.header}>
            Your Shopping Bag
          </Typography>
        </Grid>
        {!!total && (
          <Grid item xs={12}>
            <Typography variant="muted_text" className={styles.side_header}>
              {total} Items
            </Typography>
          </Grid>
        )}
        {record?.length ? (
          <Grid container className={styles.cart_container}>
            {record?.map((item) => {
              return (
                <CartRtwItem
                  key={item?.id}
                  data={item}
                  handleChangeQuantity={handleChangeQuantity}
                  removeItem={handleRemoveItem}
                />
              )
            })}
          </Grid>
        ) : (
          <Grid
            container
            item
            direction="column"
            alignItems="center"
            className={styles.empty_orders}>
            <Grid item>
              <Image src={EmptyCartImage} alt="Empty Cart" className={styles.empty_cart_image} />
            </Grid>
            <Grid item className={styles.first_line}>
              <Typography variant="h4" className={styles.side_header}>
                Your shopping bag is empty!!
              </Typography>
            </Grid>
            <Grid item className={styles.muted_line}>
              <Typography variant="h4" className={styles.muted_text}>
                Looks like you haven’t made your choice yet..
              </Typography>
            </Grid>
            <Grid item>
              <Button
                className={styles.shop_now_btn}
                onClick={() => router.push("/user/dashboard")}>
                <Typography variant="h4" className={styles.side_header}>
                  Shop Now
                </Typography>
              </Button>
            </Grid>
          </Grid>
        )}
      </Grid>
    </React.Fragment>
  )
}

export default CartListing
