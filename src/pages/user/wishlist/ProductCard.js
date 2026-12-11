import { Grid, Typography } from "@mui/material"
import Image from "next/image"
import React from "react"
import { useStyles } from "../../../styles/wishlistStyles"
import Wishlisted from "@local/assets/images/icons/WishlistSelected.svg"
import PlaceholderImage from "@local/assets/images/image/PlaceHolder.png"
import useWishlistController from "@local/controllers/privateControllers/wishlist.controller"
import { useTheme } from "@mui/system"
import { useRouter } from "next/router"

const ProductCard = ({ data, onDelete }) => {
  const { handleDeleteItem } = useWishlistController()
  const theme = useTheme()
  const router = useRouter()

  const styles = { ...useStyles() }

  const viewDetail = (id) => {
    router.push(`/user/productDetails/${id}`)
  }

  return (
    <React.Fragment>
      <Grid container item
      // onClick={() => viewDetail(data?.product_id)}
      >
        <div
          style={{
            border: `1px solid ${theme.palette.text.lightgrey}`,
            borderRadius: 8,
            padding: 1
          }}>
          <Grid item sx={styles.image_container}>
            <Grid item sx={styles.top_right} onClick={(e) => handleDeleteItem(e, onDelete)}>
              <Image src={Wishlisted} alt="Remove" />
            </Grid>

            <Image
              src={data?.cover_image_url ? data?.cover_image_url : PlaceholderImage}
              alt={"title"}
              style={{
                borderTopRightRadius: 5,
                borderTopLeftRadius: 5
              }}
              width={275}
              height={275}
            />
          </Grid>
          <Grid item xs={12} sx={styles.product_content} style={{ marginLeft: 10 }}>
            <span
              style={{
                textTransform: "capitalize",
                fontSize: "24px",
                fontWeight: 600,
                marginBottom: "8px"
              }}>
              $ {data?.price}
            </span>
            <Grid item>
              <Typography variant="p1">{data?.title}</Typography>
            </Grid>
          </Grid>
        </div>
      </Grid>
    </React.Fragment>
  )
}

export default ProductCard
