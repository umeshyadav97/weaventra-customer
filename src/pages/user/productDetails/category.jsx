import useProductsConstroller from "@local/controllers/products-controllers/products.controller"
import ProductCard from "@local/pages/public/productCard"
import { Grid } from "@mui/material"
import React from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { useStyles } from "@local/styles/indexStyles"
import PaginationLoader from "@local/components/Loader/PaginationLoader"
import useCategoryProductsConstroller from "@local/controllers/products-controllers/categoryProduct-controller"
import { useEffect } from "react"

const CategoryProduct = () => {
  const styles = useStyles()
  const { fetchProducts, productsData, fetchMoreProducts, hasMore } =
    useCategoryProductsConstroller()
  const productController = useProductsConstroller()

  useEffect(() => {
    const urlSearchParams = new URLSearchParams(window.location.search)

    const catId = urlSearchParams.get("cat_id")

    if (catId !== undefined) {
      fetchProducts(catId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      <Grid container sx={styles.main} justifyContent="space-between">
        <Grid item>
          {/*Product Listing */}
          <InfiniteScroll
            dataLength={productsData?.count || 0}
            next={fetchMoreProducts}
            hasMore={hasMore}
            loader={<PaginationLoader />}
            style={{ overflow: "hidden" }}>
            <Grid
              container
              spacing={2}
              alignItems="center"
              sx={{ width: "100% !important" }}
              style={{ marginInline: "auto" }}>
              {productsData?.map((product, index) => (
                <Grid item xs={12} md={4} lg={3} xl={3} sm={6} key={index}>
                  <ProductCard
                    key={index}
                    data={product}
                    addWishlist={() => productController.addWishlist(product?.id)}
                    removeWishlist={() => productController.removeWishlist(product?.wishlist?.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </InfiniteScroll>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default CategoryProduct
