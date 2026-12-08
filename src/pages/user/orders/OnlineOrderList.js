import CardLoader from "@local/components/Loader/CardLoader"
import React from "react"
import EmptyOrder from "./EmptyOrder"
import { Grid } from "@mui/material"
import useOrderController from "@local/controllers/privateControllers/orders/order.controller"
import { useStyles } from "../../../styles/ordersStyles"
import InfiniteScroll from "react-infinite-scroll-component"
import PaginationLoader from "@local/components/Loader/PaginationLoader"
import useOnlineOrdersController from "@local/controllers/privateControllers/orders/onlineOrders.controller"
import { useEffect } from "react"
import OrderListCard from "./OrderListCard"

const OnlineOrderList = () => {
  const { isLoggedIn, navigate } = useOrderController()
  const { loading, record, fetchOrders, fetchMoreData, hasMore } = useOnlineOrdersController()
  const styles = useStyles()

  useEffect(() => {
    fetchOrders()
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
                    <OrderListCard
                      key={item?.id}
                      data={item}
                      viewDetail={() =>
                        navigate.push({
                          pathname: `/user/orders/online-order-details`,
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

export default OnlineOrderList
