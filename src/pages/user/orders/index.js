import React from "react"
import { useStyles } from "../../../styles/ordersStyles"
import { Box, Breadcrumbs, Grid, Typography } from "@mui/material"
import useOrderController from "@local/controllers/privateControllers/orders/order.controller"
import OnlineOrderList from "./OnlineOrderList"
import InstoreOrderList from "./InstoreOrderList"
import { useRouter } from "next/router"

const Order = () => {
  const { steps, activeTab, changeTab } = useOrderController()
  const styles = useStyles()
  const router = useRouter()

  const navigate = (route) => {
    router.push(route)
  }

  return (
    <React.Fragment>
      <Grid item className={styles.order_grid}>
        <Box ml={2}>
          <Breadcrumbs aria-label="breadcrumb">
            <Grid>
              <Typography className={styles.Link} onClick={() => navigate("/user/dashboard")}>
                Home
              </Typography>
            </Grid>
            <Grid>
              <Typography className={styles.Link}>Orders</Typography>
            </Grid>
          </Breadcrumbs>
        </Box>
        {/* <Grid container item>
          <Grid item xs={12} sm={10} md={7} lg={5} className={styles.header_border}>
            <Typography className={styles.header}>Orders</Typography>
          </Grid>
        </Grid> */}
        <Grid container className={styles.tabs}>
          {steps?.map((step) => {
            return (
              <div
                key={step.id}
                className={activeTab === step.tab ? styles.activeStepCtr : styles.stepCtr}>
                <div
                  className={activeTab === step.tab ? styles.activeStepText : styles.stepText}
                  onClick={() => changeTab(step.tab)}>
                  {step.title}
                </div>
              </div>
            )
          })}
        </Grid>
        {activeTab === "online" && <OnlineOrderList />}
        {/* {activeTab === "in-store" && <InstoreOrderList />} */}
      </Grid>
    </React.Fragment>
  )
}

export default Order
