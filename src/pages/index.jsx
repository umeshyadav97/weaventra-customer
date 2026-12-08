// import { useTheme } from "@emotion/react"
import { Grid } from "@mui/material"
import React, { useEffect } from "react"
import { useStyles } from "@local/styles/indexStyles"
import ProductCard from "./public/productCard"
import useProductsConstroller from "@local/controllers/products-controllers/products.controller"
import HeroSection from "./public/HeroSection"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "@local/components/PaginationLoader/PaginationLoader"
import ProductFilter from "./user/dashboard/Filter"
import PrimaryHeader from "@local/components/primaryHeader"

function Index() {
  const styles = useStyles()

  const productController = useProductsConstroller()
  const {
    Filter,
    SORT_FILTER,
    sortValue,
    handleSort,
    fetchCategory,
    category,
    activeTab,
    changeTab,
    moreFilter,
    openFilter,
    handleClear,
    fetchSubCategory,
    subCategory,
    handleSubCategoryChange,
    selectedSubCategorylist,
    setselectedSubCategorylist,
    SizeList,
    selectedSizelist,
    fetchSizes,
    handleSizeChange,
    color,
    fetchColors,
    handleColorChange,
    selectedColorlist,
    isExpanded,
    handleClick,
    Price_listLabel,
    Price_Label,
    Price_list,
    setPrice_list,
    handleSubCategoryCheckBox,
    handlePriceChangeSelect,
    selectedSubCategoryId,
    handleSizeCheckBox,
    handleColorCheckBox,
    selectedSizeId,
    selectedColorId
  } = useProductsConstroller()

  useEffect(() => {
    productController.fetchProducts(
      Filter,
      selectedSubCategoryId,
      selectedSizeId,
      selectedColorId,
      sortValue,
      activeTab
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    // eslint-disable-next-line react-hooks/exhaustive-deps
    Price_list?.[0],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    Price_list?.[1],
    selectedSubCategoryId,
    selectedSubCategorylist,
    selectedSizeId,
    selectedSizelist,
    selectedColorId,
    selectedColorlist,
    sortValue,
    activeTab
  ])

  return (
    <React.Fragment>
      <PrimaryHeader title="Weaventra Seller" />
      <Grid container sx={styles.main} justifyContent="space-between">
        <Grid container alignItems="center">
          <HeroSection />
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
          {/*Product Listing */}
          <InfiniteScroll
            dataLength={productController?.productsData?.count || 0}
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
              {productController?.productsData?.map((product, index) => (
                <Grid item xs={12} md={4} lg={3} xl={3} sm={6} key={index}>
                  <ProductCard
                    key={index}
                    data={product}
                    addWishlist={(e) => productController.addWishlist(product?.id, e)}
                    removeWishlist={(e) =>
                      productController.removeWishlist(product?.wishlist?.id, e)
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
