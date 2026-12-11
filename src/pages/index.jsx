// import { useTheme } from "@emotion/react"
import { Grid, Typography } from "@mui/material"
import React, { useEffect } from "react"
import { useStyles } from "@local/styles/indexStyles"
import ProductCard from "./public/productCard"
import useProductsConstroller from "@local/controllers/products-controllers/products.controller"
import HeroSection from "./public/HeroSection"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "@local/components/PaginationLoader/PaginationLoader"
import ProductCategoryFilter from "@local/components/productsComponents/ProductCategoryFilter"
// import ProductFilter from "./user/dashboard/Filter"
import PrimaryHeader from "@local/components/primaryHeader"

function Index() {
  const styles = useStyles()
  const productController = useProductsConstroller()
  const { Filter, sortValue, category, activeTab, changeTab } = productController

  useEffect(() => {
    productController.fetchProducts(Filter, undefined, undefined, undefined, sortValue, activeTab)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue, activeTab])

  return (
    <React.Fragment>
      <PrimaryHeader title="Weaventra Market" />
      <Grid container sx={styles.main} justifyContent="space-between">
        <Grid container alignItems="center">
          <HeroSection />
          <Grid item xs={12}>
            <ProductCategoryFilter
              category={category}
              activeTab={activeTab}
              changeTab={changeTab}
              fetchCategory={productController.fetchCategory}
            />
            {/* Filter controls are intentionally hidden for now and kept here to restore later.
            <ProductFilter
              Filter={Filter}
              SORT_FILTER={SORT_FILTER}
              sortValue={sortValue}
              handleSort={handleSort}
              fetchCategory={fetchCategory}
              category={category}
              activeTab={activeTab}
              changeTab={changeTab}
              moreFilter={moreFilter}
              openFilter={openFilter}
              handleClear={handleClear}
              fetchSubCategory={fetchSubCategory}
              subCategory={subCategory}
              handleSubCategoryChange={handleSubCategoryChange}
              selectedSubCategorylist={selectedSubCategorylist}
              setselectedSubCategorylist={setselectedSubCategorylist}
              SizeList={SizeList}
              selectedSizelist={selectedSizelist}
              fetchSizes={fetchSizes}
              handleSizeChange={handleSizeChange}
              color={color}
              fetchColors={fetchColors}
              handleColorChange={handleColorChange}
              selectedColorlist={selectedColorlist}
              isExpanded={isExpanded}
              handleClick={handleClick}
              Price_listLabel={Price_listLabel}
              Price_Label={Price_Label}
              Price_list={Price_list}
              setPrice_list={setPrice_list}
              handleSubCategoryCheckBox={handleSubCategoryCheckBox}
              handlePriceChangeSelect={handlePriceChangeSelect}
              selectedSubCategoryId={selectedSubCategoryId}
              handleSizeCheckBox={handleSizeCheckBox}
              handleColorCheckBox={handleColorCheckBox}
            />
            */}
          </Grid>
          <Grid item xs={12} id="products" sx={{ scrollMarginTop: 3 }}>
            <Typography sx={{ mb: 1, color: "text.secondary" }}>
              {productController.productsLoading && productController.totalProducts === 0
                ? "Loading products..."
                : `Showing ${productController.productsData.length} of ${productController.totalProducts} products`}
            </Typography>
          </Grid>
          <InfiniteScroll
            dataLength={productController.productsData.length}
            next={productController.fetchMoreProducts}
            hasMore={productController.hasMore}
            loader={<PaginationLoader />}
            style={{ overflow: "hidden" }}>
            <Grid
              container
              spacing={2}
              alignItems="center"
              sx={{ width: "100% !important" }}
              style={{ marginInline: "auto" }}>
              {productController.productsData.map((product, index) => (
                <Grid item xs={12} md={4} lg={3} xl={3} sm={6} key={product.id || index}>
                  <ProductCard
                    data={product}
                    addWishlist={(event) => productController.addWishlist(product.id, event)}
                    removeWishlist={(event) =>
                      productController.removeWishlist(product.wishlist?.id, event)
                    }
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

export default Index
