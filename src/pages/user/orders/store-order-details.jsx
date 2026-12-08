import ChipButton from "@local/components/Buttons/ChipButton"
import LoaderContent from "@local/components/Loader/LoaderContent"
import useStoreOrderDetailsController from "@local/controllers/privateControllers/orders/storeOrder.details.controller"
import { convertDateFormat } from "@local/helpers/app-dates/dates"
import { capitalizeStr, removeUnderScore } from "@local/helpers/textUtils"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useStyles } from "@local/styles/ordersStyles"
import { Divider, Grid, Typography } from "@mui/material"
import Image from "next/image"
import { useRouter } from "next/router"
import React, { useEffect } from "react"
import DownArrow from "@local/assets/images/icons/down-arrow.svg"
import UpArrow from "@local/assets/images/icons/up_arrow.svg"
import RefundSummary from "@local/components/orderComponents/RefundSummary"

const StoreOrderDetail = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const {
    loading,
    record,
    refund,
    refundSummary,
    openRefund,
    fetchOrderDetails,
    fetchRefundDetails,
    getStatusColor,
    getColor,
    handleRefundSummary,
    handleOpenRefund,
    handleCloseRefundSummary,
    refundInfo,
    refundMode
  } = useStoreOrderDetailsController()

  const router = useRouter()
  const styles = useStyles()

  const navigate = (route) => {
    router.push(route)
  }

  useEffect(() => {
    if (isLoggedIn) {
      const urlSearchParams = new URLSearchParams(window?.location?.search)
      const ID = urlSearchParams.get("ID")
      fetchOrderDetails(ID)
      fetchRefundDetails(ID)
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line
  }, [])
  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      {loading ? (
        <LoaderContent />
      ) : (
        <Grid container className={styles.order_detail}>
          {/* Back button */}
          <Grid container item>
            <Typography
              variant="h4"
              className={styles.back_button}
              onClick={() => navigate("/user/orders")}>
              Back to orders
            </Typography>
          </Grid>
          {/* Heading */}
          <Grid container alignItems="center" className={styles.detail_header}>
            <Grid item xs={12} lg={9}>
              <Grid container className={styles.instore_order_detail_header}>
                {/* Order-no */}
                <Grid item className={styles.center_align}>
                  <Typography variant="h4" className={styles.order_details_sideHeader}>
                    #{`${record?.order_num}`}
                  </Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Order Type */}
                <Grid item className={styles.center_align}>
                  <Typography className={styles.total_text}>{`In Store`}</Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Date of Order */}
                <Grid item className={styles.center_align}>
                  <Typography className={styles.header_content}>
                    {convertDateFormat(record?.created_at)}
                  </Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Total Price */}
                <Grid item className={styles.center_align}>
                  <Typography
                    className={
                      styles.header_content
                    }>{`Total Price: $${record?.total_amount}`}</Typography>
                </Grid>
                <Divider orientation="vertical" flexItem className={styles.vertical_divider} />
                {/* Status */}
                <Grid item className={styles.center_align}>
                  <ChipButton
                    color={getStatusColor(record?.order_status)}
                    textColor={getColor(record?.order_status)}
                    label={
                      record?.order_status === "IN_PROGRESS"
                        ? "In Progress"
                        : record?.order_status === "REFUND"
                        ? "Refunded"
                        : record?.order_status === "PARTIAL_REFUND"
                        ? "Partial Refunded"
                        : removeUnderScore(capitalizeStr(record?.order_status))
                    }
                    style={{ padding: "7px 10px" }}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid item container justifyContent="space-between" className={styles.order_detail_box}>
            <Grid item xs={12} container className={styles.order_list}>
              {record?.order_items?.map((pro, index) => (
                <Grid item key={index} className={styles.product_grid}>
                  <Grid container justifyContent="space-between">
                    <Image
                      src={pro?.cover_image_url}
                      alt="product"
                      className={styles.product_img}
                      width={100}
                      height={100}
                    />
                    <Grid item xs={8} sm={10} md={9} lg={10}>
                      <Grid container justifyContent="space-between">
                        <Grid item>
                          <Typography className={styles.side_header}>
                            {capitalizeStr(pro?.product)}{" "}
                          </Typography>
                        </Grid>
                        <Grid item>
                          <Typography className={styles.side_header}>
                            ${pro?.original_price}
                          </Typography>
                        </Grid>
                      </Grid>
                      {/* Product Details */}
                      <Grid item>
                        <Grid item>
                          <Typography className={styles.cancel_btn_text}>
                            Size: <span className={styles.txt}>{pro.size_name}</span>
                          </Typography>
                        </Grid>
                        <Grid item>
                          <Typography className={styles.cancel_btn_text}>
                            Color: <span className={styles.txt}>{pro.variant || "NA"}</span>
                          </Typography>
                        </Grid>
                        <Grid item>
                          <Typography className={styles.cancel_btn_text}>
                            Quantity: <span className={styles.txt}>{pro.quantity}</span>
                          </Typography>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              ))}
            </Grid>
            <Grid container className={styles.shipping_payment}>
              {/* Store Details */}
              <Grid container direction="column" className={styles.address_box}>
                <Grid item p={3}>
                  <Typography variant="h4" className={styles.side_header}>
                    Store Details
                  </Typography>
                </Grid>
                <Divider orientation="horizontal" flexItem className={styles.divider} />
                <Grid item>
                  {/* Staff Member Name */}
                  <Grid item className={styles.shipping_detail}>
                    <Grid item>
                      <div className={styles.muted_header}>Store Name</div>
                      <div className={styles.details_txt}>
                        {capitalizeStr(record?.store_info?.name)}
                      </div>
                    </Grid>
                    {/* Address */}
                    <Grid item mt={2}>
                      <div className={styles.muted_header}>Address</div>
                      <div className={styles.details_txt}>
                        {`${record?.store_info?.address_line_1}, ${
                          record?.store_info?.address_line_2
                            ? record?.store_info?.address_line_2 + ", "
                            : null
                        } ${record?.store_info?.city}, ${record?.store_info?.state}, ${
                          record?.store_info?.postal_code
                        }`}
                      </div>
                    </Grid>
                    {/* Contact Number */}
                    <Grid item mt={2}>
                      <div className={styles.muted_header}>Contact Number</div>
                      <div className={styles.details_txt}>
                        ({`${record?.store_info?.country_code}`}) {record?.store_info?.phone}
                      </div>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              {/* Payment Summary */}
              <Grid item mt={4}>
                <Grid container direction="column" className={styles.address_box}>
                  <Grid container justifyContent="space-between" p={3}>
                    <Grid item>
                      <Typography variant="h4" className={styles.side_header}>
                        Payment Summary
                      </Typography>
                    </Grid>
                  </Grid>
                  <Divider orientation="horizontal" flexItem className={styles.divider} />
                  <Grid item container className={styles.shipping_detail}>
                    {/* Sub Total */}
                    <Grid container justifyContent="space-between">
                      <div className={styles.muted_header}>Sub Total</div>
                      <div className={styles.details_txt}>${record?.sub_total}</div>
                    </Grid>
                    {/* Mode of Payment */}
                    {record?.payment_method_name && (
                      <Grid container justifyContent="space-between" mt={2}>
                        <div className={styles.muted_header}>Mode of Payment</div>
                        <div className={styles.details_txt}>{record?.payment_method_name}</div>
                      </Grid>
                    )}
                    {/*  Tax */}
                    {record?.tax_info?.map((tax, index) => (
                      <Grid container justifyContent="space-between" mt={2} key={index}>
                        <div
                          className={styles.muted_header}>{`${tax.name} ${tax?.percentage}%`}</div>
                        <div className={styles.details_txt}>${tax?.tax_amount}</div>
                      </Grid>
                    ))}
                    {/* Discount */}
                    {record?.total_discount > 0 && (
                      <Grid container justifyContent="space-between" alignItems="baseline" mt={2}>
                        <div className={styles.muted_header}>Discount</div>
                        <div className={styles.discount_txt}>- ${record?.total_discount}</div>
                      </Grid>
                    )}
                    {/* Total Paid Amount */}
                    <Grid container justifyContent="space-between" mt={2}>
                      <div className={styles.muted_header}>Total Paid Amount</div>
                      <div className={styles.details_txt}>${record?.order_amount}</div>
                    </Grid>
                    {/* Store Credit */}
                    {record?.is_store_credit_used && (
                      <Grid container justifyContent="space-between" mt={2}>
                        <div className={styles.muted_header}>Store Credit</div>
                        <div className={styles.discount_txt}>${record?.store_credit_amount}</div>
                      </Grid>
                    )}
                    <div className={styles.divider_1} />
                    {/* Total Amount */}
                    <Grid container justifyContent="space-between">
                      <div className={styles.muted_header}>Total Amount</div>
                      <div className={styles.side_header}>${record?.total_amount}</div>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              {/* Refund Summary */}
              {refund.length > 0 ? (
                <Grid item mt={4}>
                  <Grid container direction="column" className={styles.address_box}>
                    <Grid item xs={12}>
                      <Grid item p={3}>
                        <Typography className={styles.header_1}>Refund Summary</Typography>
                      </Grid>
                      <Divider className={styles.divider} />
                      {refund.length === 1
                        ? refund?.map((ref, index) => (
                            <Grid item key={index} className={styles.shipping_detail}>
                              <Grid container xs={12}>
                                <Grid item xs={6}>
                                  <Typography variant="h5" className={styles.summary_Heading}>
                                    Mode Of Refund
                                  </Typography>
                                </Grid>
                                <Grid item xs={6} className={styles.textAlignEnd}>
                                  <Typography variant="h5" className={styles.txt}>
                                    {removeUnderScore(capitalizeStr(ref.mode))}
                                  </Typography>
                                </Grid>
                              </Grid>
                              <Grid container xs={12} style={{ marginTop: "10px" }}>
                                <Grid item xs={6} md={6} sm={6} lg={6}>
                                  <Typography variant="h5" className={styles.summary_Heading}>
                                    Refunded By
                                  </Typography>
                                </Grid>
                                <Grid
                                  item
                                  xs={6}
                                  md={6}
                                  sm={6}
                                  lg={6}
                                  className={styles.textAlignEnd}>
                                  <Typography variant="h5" className={styles.txt}>
                                    {capitalizeStr(ref.refunded_by)}
                                  </Typography>
                                </Grid>
                              </Grid>
                              <Grid container xs={12} style={{ marginTop: "10px" }}>
                                <Grid item xs={4}>
                                  <Typography variant="h5" className={styles.summary_Heading}>
                                    Refund Date & Time
                                  </Typography>
                                </Grid>
                                <Grid item xs={8} className={styles.textAlignEnd}>
                                  <Typography variant="h5" className={styles.txt}>
                                    {`${ref.refund_date} ${ref.refund_time}`}
                                  </Typography>
                                </Grid>
                              </Grid>
                              {ref?.refund_transaction_id && (
                                <Grid container xs={12} style={{ marginTop: "10px" }}>
                                  <Grid item xs={6} style={{ display: "flex" }}>
                                    <Typography variant="h5" className={styles.summary_Heading}>
                                      Refund Transaction ID
                                    </Typography>
                                  </Grid>
                                  <Grid item xs={6} className={styles.textAlignEnd}>
                                    <Typography variant="h5" className={styles.txt}>
                                      {ref?.refund_transaction_id}
                                    </Typography>
                                  </Grid>
                                </Grid>
                              )}
                              <Grid
                                container
                                xs={12}
                                md={12}
                                sm={12}
                                lg={12}
                                style={{ marginTop: "10px" }}>
                                <Grid item xs={7}>
                                  <Typography variant="h5" className={styles.summary_Heading}>
                                    Total Refund Amount
                                  </Typography>
                                </Grid>
                                <Grid item xs={5} className={styles.textAlignEnd}>
                                  <Typography className={styles.header_1}>
                                    ${ref.total_refund_amount}
                                  </Typography>
                                </Grid>
                              </Grid>
                              <Grid item mt={2} mb={2}>
                                <Typography
                                  style={{
                                    color: "#FC68A2",
                                    fontFamily: "Inter SemiBold",
                                    fontSize: "16px",
                                    cursor: "pointer",
                                    paddingLeft: "0px"
                                  }}
                                  onClick={() =>
                                    handleRefundSummary(ref.refund_summary, ref.order_type)
                                  }>
                                  View Summary
                                </Typography>
                              </Grid>
                            </Grid>
                          ))
                        : refund.map((ref, index) => (
                            <Grid item key={index} className={styles.shipping_detail}>
                              <Grid container justifyContent="space-between" mb={2}>
                                <Grid item>
                                  <Typography
                                    className={`${styles.heading} ${styles.paddingLeft0}`}>
                                    Refund #{index + 1}
                                  </Typography>
                                </Grid>
                                <Image
                                  className={styles.pointer}
                                  src={openRefund === index ? UpArrow : DownArrow}
                                  alt="arrow"
                                  onClick={() => handleOpenRefund(index)}
                                />
                              </Grid>
                              {openRefund === index && (
                                <>
                                  <Grid container xs={12}>
                                    <Grid item xs={6}>
                                      <Typography variant="h5" className={styles.summary_Heading}>
                                        Mode Of Refund
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={6} className={styles.textAlignEnd}>
                                      <Typography variant="h5" className={styles.txt}>
                                        {removeUnderScore(capitalizeStr(ref.mode))}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                  <Grid container xs={12} style={{ marginTop: "10px" }}>
                                    <Grid item xs={6} md={6} sm={6} lg={6}>
                                      <Typography variant="h5" className={styles.summary_Heading}>
                                        Refunded By
                                      </Typography>
                                    </Grid>
                                    <Grid
                                      item
                                      xs={6}
                                      md={6}
                                      sm={6}
                                      lg={6}
                                      className={styles.textAlignEnd}>
                                      <Typography variant="h5" className={styles.txt}>
                                        {capitalizeStr(ref.refunded_by)}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                  <Grid container xs={12} style={{ marginTop: "10px" }}>
                                    <Grid item xs={4}>
                                      <Typography variant="h5" className={styles.summary_Heading}>
                                        Refund Date & Time
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={8} className={styles.textAlignEnd}>
                                      <Typography variant="h5" className={styles.txt}>
                                        {`${ref.refund_date} ${ref.refund_time}`}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                  {ref?.refund_transaction_id && (
                                    <Grid container xs={12} style={{ marginTop: "10px" }}>
                                      <Grid item xs={6} style={{ display: "flex" }}>
                                        <Typography variant="h5" className={styles.summary_Heading}>
                                          Refund Transaction ID
                                        </Typography>
                                      </Grid>
                                      <Grid item xs={6} className={styles.textAlignEnd}>
                                        <Typography variant="h5" className={styles.txt}>
                                          {ref?.refund_transaction_id}
                                        </Typography>
                                      </Grid>
                                    </Grid>
                                  )}
                                  <Grid
                                    container
                                    xs={12}
                                    md={12}
                                    sm={12}
                                    lg={12}
                                    style={{ marginTop: "10px" }}>
                                    <Grid item xs={7}>
                                      <Typography variant="h5" className={styles.summary_Heading}>
                                        Total Refund Amount
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={5} className={styles.textAlignEnd}>
                                      <Typography className={styles.header_1}>
                                        ${ref.total_refund_amount}
                                      </Typography>
                                    </Grid>
                                  </Grid>
                                  <Grid item mt={2} mb={2}>
                                    <Typography
                                      style={{
                                        color: "#FC68A2",
                                        fontFamily: "Inter SemiBold",
                                        fontSize: "16px",
                                        cursor: "pointer",
                                        paddingLeft: "0px"
                                      }}
                                      onClick={() =>
                                        handleRefundSummary(ref.refund_summary, ref.order_type)
                                      }>
                                      View Summary
                                    </Typography>
                                  </Grid>
                                </>
                              )}
                            </Grid>
                          ))}
                    </Grid>
                  </Grid>
                </Grid>
              ) : null}
              {/* Delivery Details */}
              {record?.delivery_type === "STORE_DELIVERY" &&
                record?.order_tracking?.del_person_detail?.name && (
                  <Grid item mt={4}>
                    <Grid container direction="column" className={styles.address_box}>
                      <Grid item p={3}>
                        <Typography variant="h4" className={styles.side_header}>
                          Delivery Details
                        </Typography>
                      </Grid>
                      <Divider orientation="horizontal" flexItem className={styles.divider} />
                      <Grid item className={styles.shipping_detail}>
                        {/* Delivery Person Name */}
                        <Grid item>
                          <div className={styles.muted_header}>Delivery Person Name</div>
                          <div className={styles.details_txt}>
                            {capitalizeStr(record?.order_tracking?.del_person_detail?.name)}
                          </div>
                        </Grid>
                        {/* Contact Number */}
                        <Grid item mt={2}>
                          <div className={styles.muted_header}>Contact Number</div>
                          <div
                            className={
                              styles.details_txt
                            }>{`(${record?.order_tracking?.del_person_detail?.country_code}) ${record?.order_tracking?.del_person_detail?.phone}`}</div>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                )}
            </Grid>
          </Grid>
        </Grid>
      )}
      {refundSummary && (
        <RefundSummary
          open={refundSummary}
          handleClose={handleCloseRefundSummary}
          refundInfo={refundInfo}
          order_id={record?.order_num}
          created_at={record?.created_at}
          mode={refundMode}
        />
      )}
    </React.Fragment>
  )
}

export default StoreOrderDetail
