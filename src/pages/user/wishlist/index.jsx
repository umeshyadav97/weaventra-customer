import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { Box, Breadcrumbs, Button, Grid, Typography } from "@mui/material"
import { useRouter } from "next/router"
import React from "react"
import { useStyles } from "../../../styles/wishlistStyles"
import useWishlistController from "@local/controllers/privateControllers/wishlist.controller"
import ProductCard from "./ProductCard"
import Image from "next/image"
import { useEffect } from "react"
import CardLoader from "@local/components/Loader/CardLoader"
import NoWishlistFound from "@local/assets/images/icons/No-wishlist-items.svg"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "@local/components/Loader/PaginationLoader"

const Wishlist = () => {
  const {
    loading,
    record,
    total,
    hasMore,
    fetchWishlistProduct,
    fetchMoreData,
    removeWishlistProduct
  } = useWishlistController()
  const IsLogged = StorageManager.get(IS_LOGGED)
  const router = useRouter()
  const classes = { ...useStyles() }

  const navigate = (route) => {
    router.push(route)
  }

  useEffect(() => {
    fetchWishlistProduct()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {!IsLogged ? () => navigate("/auth/login") : null}
      <Grid item sx={classes.main_container}>
        <Box mb={2}>
          <Breadcrumbs aria-label="breadcrumb">
            <Grid>
              <Typography sx={classes.Link} onClick={() => navigate("/user/dashboard")}>
                Home
              </Typography>
            </Grid>
            <Grid>
              <Typography sx={classes.Link}>Wishlist Product</Typography>
            </Grid>
          </Breadcrumbs>
        </Box>
        <Grid container mb={2}>
          <Grid item>
            <Typography sx={classes.header}>Wishlist</Typography>
          </Grid>
          <Grid item ml={1}>
            <Typography sx={classes.muted_header}>({total} Items)</Typography>
          </Grid>
        </Grid>
        {/* Product List */}
        <Grid container xs={12}>
          {!loading ? (
            <>
              {record?.length ? (
                <>
                  <InfiniteScroll
                    dataLength={record.length}
                    next={fetchMoreData}
                    hasMore={hasMore}
                    style={{ overflow: "hidden" }}
                    loader={<PaginationLoader />}></InfiniteScroll>
                  <Grid container xs={12} spacing={2}>
                    {record?.map((item, index) => (
                      <Grid item key={index}>
                        <ProductCard
                          key={item.id}
                          data={item.product_data}
                          onDelete={() => removeWishlistProduct(item.id)}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </>
              ) : (
                <Grid container item direction="column" alignItems="center">
                  <Grid item>
                    <Image
                      src={NoWishlistFound}
                      alt="No WishlistFound"
                      sx={classes.empty_wishlist}
                    />
                  </Grid>
                  <Grid item sx={classes.first_line}>
                    <Typography variant="h4" sx={classes.side_header}>
                      Your wishlist is currently empty!!
                    </Typography>
                  </Grid>
                  <Grid item sx={classes.muted_line}>
                    <Typography variant="h4" sx={classes.muted_text}>
                      Explore from the wide range of products and shortlist items you wish for
                    </Typography>
                  </Grid>
                  <Grid item mt={2}>
                    <Button sx={classes.shop_now_btn} onClick={() => navigate("/")}>
                      <Typography variant="heading4">Shop Now</Typography>
                    </Button>
                  </Grid>
                </Grid>
              )}
            </>
          ) : (
            <CardLoader />
          )}
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default Wishlist
