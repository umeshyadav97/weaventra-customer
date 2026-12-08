import { Grid, Typography } from "@mui/material"
import { useTheme } from "@mui/system"
import Image from "next/image"
import React from "react"
import { useStyles } from "@local/styles/Products/ProductCardStyle"
// import Wishlisted from "@local/assets/images/icons/WishlistSelected.svg"
// import Wishlist from "@local/assets/images/icons/WishlistIcon.svg"
import Rating from "@local/assets/images/icons/Rating.svg"
import RatingYellow from "@local/assets/images/icons/Staryellow.svg"
import { useRouter } from "next/router"

const ProductCard = ({ data }) => {
  const theme = useTheme()
  const styles = useStyles()
  const router = useRouter()

  const viewDetail = (id) => {
    router.push(`/user/productDetails/${id}`)
  }

  return (
    <Grid
      container
      sx={{ cursor: "pointer" }}
      direction="column"
      onClick={() => viewDetail(data?.id)}>
      <Grid item className={styles.image_container}>
        {/* TODO: Restore the wishlist bookmark when its API is available.
        <div
          className={styles.top_right}
          onClick={data?.wishlist ? (e) => removeWishlist(e) : (e) => addWishlist(e)}>
          <Image src={data?.wishlist ? Wishlisted : Wishlist} alt="Remove" />
        </div>
        */}
        <Image
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
          src={data?.url}
          alt={data?.title || "Product"}
          className={styles.productImage}
        />
      </Grid>
      <Grid container>
        <Grid item xs={8}>
          <Typography variant="title">{data?.title}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Grid container spacing={1} justifyContent="flex-end">
            <Grid item>
              <Typography variant="subhead" color={theme.palette.text.grey}>
                ${data?.price}
              </Typography>
            </Grid>
            <Grid item>
              <Image
                fetchpriority="high"
                src={data?.rating > 0 ? RatingYellow : Rating}
                alt="Rating"
                style={{ marginRight: "5px", marginBottom: "-2px" }}
              />
              <Typography variant="subhead" color={theme.palette.text.grey}>
                {data?.rating}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  )
}

export default ProductCard