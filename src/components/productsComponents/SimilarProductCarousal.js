import useSimilarProductsConstroller from "@local/controllers/products-controllers/similarProduct-controller"
import ProductCard from "@local/pages/public/productCard"
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material"
import { Typography } from "@mui/material"
import { useRouter } from "next/router"
import React from "react"
import { useEffect } from "react"
import ItemsCarousel from "react-items-carousel"

const SimilarProductCarousal = (props) => {
  const { history, parentCategoryId, parentCategoryTitle } = props
  const {
    fetchSimilarProductData,
    similarProductList,
    activeItemIndex,
    chevronWidth,
    cardNumber,
    handleResize,
    setActiveItemIndex
  } = useSimilarProductsConstroller()
  const navigate = useRouter()
  const ID = navigate.query.id

  useEffect(() => {
    if (ID !== undefined) {
      fetchSimilarProductData(ID)
    }
    //eslint-disable-next-line
  }, [])

  useEffect(() => {
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {similarProductList.length ? (
        <Typography style={{ fontSize: "32px", fontWeight: "bold", marginTop: "70px" }}>
          Similar Products
        </Typography>
      ) : (
        ""
      )}
      <br />
      <ItemsCarousel
        requestToChangeActive={setActiveItemIndex}
        activeItemIndex={activeItemIndex}
        numberOfCards={cardNumber}
        gutter={40}
        infiniteLoop="true"
        leftChevron={
          <ArrowBackIos fontSize="large" style={{ marginBottom: "120px", marginRight: "-25px" }} />
        }
        rightChevron={
          <ArrowForwardIos
            fontSize="large"
            style={{ marginBottom: "120px", marginLeft: "-10px" }}
          />
        }
        outsideChevron
        chevronWidth={chevronWidth}>
        {similarProductList.length
          ? similarProductList.map((data, index) => (
              <div
                key={index}
                style={{
                  borderRadius: "10px",
                  backgroundColor: "#FFFFFF",
                  marginBottom: "80px"
                }}>
                <ProductCard
                  history={history}
                  data={data}
                  key={index}
                  hrefTitle={parentCategoryTitle}
                  ParentCategoryId={parentCategoryId}
                />
              </div>
            ))
          : ""}
      </ItemsCarousel>
    </React.Fragment>
  )
}

export default SimilarProductCarousal
