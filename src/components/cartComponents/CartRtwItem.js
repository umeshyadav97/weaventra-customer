import { useStyles } from "@local/styles/cartStyles"
import { Grid, Typography } from "@mui/material"
import Image from "next/image"
import { useRouter } from "next/navigation"
import React from "react"

const CartRtwItem = ({ data, handleChangeQuantity, removeItem }) => {
  const router = useRouter()
  const styles = useStyles()
  return (
    <React.Fragment>
      <Grid container className={styles.card}>
        <Grid item>
          <Grid onClick={() => router.push(`/user/productDetails/${data.product}`)}>
            <Image
              src={data?.product_details?.cover_image_url}
              alt="product-img"
              width={190}
              height={210}
              className={styles.cart_image}
            />
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6} md={7} lg={8} container direction="column">
          {/* Product Name */}
          <Grid item container spacing={1}>
            <Grid item sm={12} md={6}>
              <Grid
                className={styles.link}
                onClick={() => router.push(`/user/productDetails/${data.product}`)}>
                <Typography className={styles.product_title}>
                  {data.product_details.title}
                </Typography>
              </Grid>
            </Grid>
            <Grid item container sm={12} md={6}>
              {/* Price & Offer */}
              <Grid item className={styles.cart_title}>
                {data.offer?.offer_price ? (
                  <>
                    <span
                      className={
                        styles.product_title
                      }>{`$${data.offer.offer_price.toLocaleString()}`}</span>
                    <Grid
                      className={styles.content}
                      style={{
                        marginTop: "10px",
                        textDecoration: data.offer.offer_price ? "line-through" : ""
                      }}>
                      <span
                        className={styles.muted_text}>{`$${data.sub_total.toLocaleString()}`}</span>
                    </Grid>
                  </>
                ) : (
                  <span
                    className={styles.product_title}>{`$${data.sub_total.toLocaleString()}`}</span>
                )}
              </Grid>
              {/* Remove */}
              <Grid item style={{ marginLeft: "auto" }}>
                <Typography
                  className={`${styles.side_header} ${styles.remove}`}
                  onClick={() => removeItem(data.id)}>
                  Remove
                </Typography>
              </Grid>
            </Grid>
          </Grid>
          {/* Size */}
          <Grid item container>
            <Grid item mt={2}>
              <span className={styles.label}>Size:</span>
              <span className={styles.content}>{data.selected_size}</span>
            </Grid>
          </Grid>
          {/* Color*/}
          <Grid item container>
            <Grid item mt={2}>
              <span className={styles.label}>Color:</span>
              <span className={styles.content}>{data.colour}</span>
            </Grid>
          </Grid>
          {/* Inc/Dec Button */}
          <Grid item container justifyContent="space-between">
            <Grid item>
              <div className={styles.min_add_button}>
                <div className="input-group">
                  <span
                    className={`${styles.operation} ${styles.left}`}
                    onClick={() => handleChangeQuantity(data.id, data.quantity - 1)}>
                    -
                  </span>
                  <span className={styles.quantity}>{data.quantity}</span>
                  <span
                    className={`${styles.operation} ${styles.right}`}
                    onClick={() => handleChangeQuantity(data.id, data.quantity + 1)}>
                    +
                  </span>
                </div>
              </div>
            </Grid>
          </Grid>
          {data.is_coupon_applied && (
            <Grid item container justifyContent="space-between">
              <Grid item className={styles.color}>
                <span className={styles.coupon_msg}>{`Coupon Applied!`}</span>
              </Grid>
            </Grid>
          )}
          {!!data.error && (
            <Grid item container justifyContent="space-between">
              <Grid item className={styles.color}>
                <span className={styles.error_msg}>{data.error}</span>
              </Grid>
            </Grid>
          )}
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default CartRtwItem
