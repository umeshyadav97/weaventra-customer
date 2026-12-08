import useOrderController from "@local/controllers/privateControllers/orders/order.controller"
import React, { useEffect } from "react"
import InStoreOrderCard from "./InStoreOrderCard"
import EmptyOrder from "./EmptyOrder"
import { Grid } from "@mui/material"
import { useStyles } from "../../../styles/ordersStyles"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "@local/components/Loader/PaginationLoader"
import CardLoader from "@local/components/Loader/CardLoader"
import useStoreOrdersController from "@local/controllers/privateControllers/orders/storeOrder.controller"

const InstoreOrderList = () => {
  const { isLoggedIn, navigate } = useOrderController()
  const { loading, record, fetchStoreOrders, fetchMoreData, hasMore } = useStoreOrdersController()
  const styles = useStyles()

  useEffect(() => {
    fetchStoreOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      <Grid container className={styles.container}>
        {!loading ? (
          <div className={styles.container_width}>
            {record?.length ? (
              <InfiniteScroll
                dataLength={record?.length}
                next={fetchMoreData}
                hasMore={hasMore}
                loader={<PaginationLoader />}>
                <Grid container item>
                  {record?.map((item) => (
                    <InStoreOrderCard
                      key={item?.id}
                      data={item}
                      viewDetail={() =>
                        navigate.push({
                          pathname: `/user/orders/store-order-details`,
                          query: {
                            ID: item?.id
                          }
                        })
                      }
                    />
                  ))}
                </Grid>
              </InfiniteScroll>
            ) : (
              <EmptyOrder />
            )}
          </div>
        ) : (
          <CardLoader />
        )}
      </Grid>
    </React.Fragment>
  )
}

export default InstoreOrderList
