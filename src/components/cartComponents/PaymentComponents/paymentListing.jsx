import { useStyles } from "@local/styles/cartStyles"
import { Breadcrumbs, Button, Dialog, Grid, Paper, Typography } from "@mui/material"
import { useRouter } from "next/router"
import React, { useEffect, useMemo } from "react"
import MuiDialogContent from "@mui/material/DialogContent"
import Radio from "@local/components/Radio"
import SavedCards from "./savedCards"
import { CardCvcElement, CardExpiryElement, CardNumberElement } from "@stripe/react-stripe-js"
import InputField from "@local/components/InputField"
import Image from "next/image"
import CrossIcon from "@local/assets/images/icons/cross-icon.svg"
import usePaymentConstroller from "@local/controllers/cart-controller.js/payment-controller"
import Checkbox from "@local/components/Checkbox"
import PaymentFailureImg from "@local/assets/images/icons/paymentIcons/Payment-Failure.svg"
import { withStyles } from "@mui/styles"

const PaymentListing = ({
  record,
  cartItems,
  payment,
  addressId,
  handleTab,
  handleOrderSuccess,
  onlyCustom
}) => {
  const {
    sending,
    mode,
    name,
    checkBox,
    cardComplete,
    paymentFailure,
    errorMessage,
    handleMode,
    handlePaymentFailure,
    handleSubmit,
    handleCompleteStatus,
    removeBorder,
    addBorder,
    handleNameChange,
    handleCheckBox,
    handlePaymentFailureClose
  } = usePaymentConstroller()
  const router = useRouter()
  const styles = useStyles()
  const options1 = useOptions("number")
  const options2 = useOptions("expiry")
  const options3 = useOptions("cvv")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <React.Fragment>
      {/* Breadcrumbs */}
      <Breadcrumbs separator="/" aria-label="breadcrumb" className={styles.breadcrumbs}>
        <Typography
          className={styles.breadcrumbs_text}
          onClick={() => router.push("/user/dashboard")}>
          Home
        </Typography>
        <Typography className={styles.breadcrumbs_text} onClick={() => handleTab("cart")}>
          Cart
        </Typography>
        <Typography className={styles.breadcrumbs_text} onClick={() => handleTab("shipping")}>
          Shipping
        </Typography>
        <Typography className={styles.breadcrumbs_text}>Payment</Typography>
      </Breadcrumbs>
      {/* Header */}
      <Grid item xs={12}>
        <Typography variant="h4" className={`${styles.header} ${styles.header_border}`}>
          Payment
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="h4" className={styles.choose_payment}>
          Choose Payment Mode
        </Typography>
      </Grid>
      <Grid container justifyContent="space-between" id="checkout">
        {/* Select Payment mode */}
        <Grid container direction="column" item xs={12} md={4} className={styles.payment_selection}>
          <Grid
            item
            container
            className={`${
              mode === "saved-card" ? styles.payment_mode_card : styles.payment_mode_credit
            }`}>
            <Grid item>
              <Radio isOn={mode === "saved-card"} onToggle={() => handleMode("saved-card")} />
            </Grid>
            <Grid item>
              <Typography className={styles.paymnet_mode_text}>SAVED CARDS</Typography>
            </Grid>
          </Grid>
          <Grid
            item
            container
            mt={1}
            className={`${
              mode === "credit-card" ? styles.payment_mode_card : styles.payment_mode_credit
            }`}>
            <Grid item>
              <Radio isOn={mode === "credit-card"} onToggle={() => handleMode("credit-card")} />
            </Grid>
            <Grid item>
              <Typography className={styles.paymnet_mode_text}>CREDIT/DEBIT CARD</Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid container item xs={12} md={7} className={styles.chosen_payment}>
          {mode === "saved-card" && (
            <SavedCards
              record={record}
              cartItems={cartItems}
              payment={payment}
              addressId={addressId}
              handleOrderSuccess={handleOrderSuccess}
              onlyCustom={onlyCustom}
              handlePaymentFailure={(msg) => handlePaymentFailure(msg)}
            />
          )}
          {mode === "credit-card" && (
            <Grid container>
              <Grid item xs={12}>
                <Typography variant="h4" className={styles.side_header}>
                  Credit/Debit Card
                </Typography>
              </Grid>
              <form
                className="Form"
                onSubmit={() =>
                  handleSubmit(event, payment, addressId, onlyCustom, handleOrderSuccess)
                }
                style={{ width: "100%", marginTop: 20 }}>
                <Grid item xs={12}>
                  <Typography className={styles.card_label}>Card Number</Typography>
                </Grid>
                <Grid
                  item
                  xs={12}
                  id="stripe_card_number"
                  style={{
                    background: "white",
                    height: "48px",
                    marginBottom: "30px",
                    padding: "14px 2px 14px 12px",
                    borderRadius: "8px",
                    border: "1px solid rgba(55, 37, 168, 0.25)"
                  }}>
                  <CardNumberElement
                    options={options1}
                    placeholder="Card Number"
                    onReady={() => {}}
                    onChange={(event) => handleCompleteStatus(event)}
                    onBlur={() => {
                      removeBorder("stripe_card_number")
                    }}
                    onFocus={() => {
                      addBorder("stripe_card_number")
                    }}
                  />
                </Grid>
                <Grid item xs={12} className={styles.card_input}>
                  <Typography variant="h4" className={styles.card_label}>
                    Name on Card
                  </Typography>
                  <InputField
                    id="name"
                    type="text"
                    placeholder="Enter name"
                    variant="outlined"
                    onChange={handleNameChange}
                    value={name}
                    fullWidth
                  />
                </Grid>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Grid item xs={12}>
                      <Typography className={styles.card_label}>Valid (MM/YY)</Typography>
                    </Grid>
                    <Grid
                      id="stripe_expiry"
                      item
                      xs={12}
                      style={{
                        background: "white",
                        height: "48px",
                        padding: "14px 2px 14px 12px",
                        borderRadius: "8px",
                        border: "1px solid rgba(55, 37, 168, 0.25)"
                      }}>
                      <CardExpiryElement
                        options={options2}
                        onReady={() => {}}
                        onChange={(event) => handleCompleteStatus(event)}
                        onBlur={() => {
                          removeBorder("stripe_expiry")
                        }}
                        onFocus={() => {
                          addBorder("stripe_expiry")
                        }}
                      />
                    </Grid>
                  </Grid>
                  <Grid item xs={6}>
                    <Grid item xs={12}>
                      <Typography className={styles.card_label}>CVC</Typography>
                    </Grid>
                    <Grid
                      id="stripe_cvv"
                      item
                      xs={12}
                      style={{
                        background: "white",
                        height: "48px",
                        padding: "14px 2px 14px 12px",
                        borderRadius: "8px",
                        border: "1px solid rgba(55, 37, 168, 0.25)"
                      }}>
                      <CardCvcElement
                        options={options3}
                        onReady={() => {}}
                        onChange={(event) => handleCompleteStatus(event)}
                        onBlur={() => {
                          removeBorder("stripe_cvv")
                        }}
                        onFocus={() => {
                          addBorder("stripe_cvv")
                        }}
                      />
                    </Grid>
                  </Grid>
                </Grid>
                <Grid container item style={{ marginTop: 20 }}>
                  <Grid item xs={1}>
                    <Checkbox isOn={checkBox} isFilled={true} onToggle={handleCheckBox} />
                  </Grid>
                  <Grid item xs={11}>
                    <Typography className={styles.payment_text}>
                      Save this card for future payment. To view stripe{" "}
                      <a href="https://stripe.com/en-i6n/legal/checkout">
                        terms and conditions click here
                      </a>
                      .
                    </Typography>
                  </Grid>
                </Grid>
                <Button
                  type="submit"
                  style={{
                    color: !cardComplete || sending ? "#A4B3CC" : "#FFFFFF",
                    background: !cardComplete || sending ? "var(--color-border)" : "var(--color-primary)",
                    border: !cardComplete || sending ? "2px solid var(--color-border)" : "2px solid var(--color-primary)",
                    "&:hover": {
                      background: !cardComplete || sending ? "var(--color-border)" : "var(--color-primary)",
                      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
                    },
                    marginTop: 20,
                    width: "inherit"
                  }}
                  className={styles.outline_wide_btn}
                  disabled={!cardComplete || sending}
                  isDisabled={!cardComplete || sending}>
                  <Typography variant="h4" className={styles.side_header}>
                    {sending ? "Processing..." : "Pay"}
                  </Typography>
                </Button>
              </form>
            </Grid>
          )}
        </Grid>
      </Grid>
      {paymentFailure && (
        <Dialog
          maxWidth="xs"
          fullWidth
          onClose={handlePaymentFailureClose}
          open={paymentFailure}
          scroll={"paper"}
          aria-labelledby="scroll-dialog-title"
          aria-describedby="scroll-dialog-description">
          <DialogContent id="scroll-dialog-title">
            <Grid container>
              <Paper elevation={0} style={{ padding: "16px" }}>
                <Grid container id="checkout">
                  <Grid
                    container
                    style={{
                      display: "flex",
                      justifyContent: "flex-end"
                    }}>
                    <Image src={CrossIcon} alt="img" onClick={handlePaymentFailureClose} />
                  </Grid>
                  <Grid
                    container
                    style={{
                      alignItems: "center",
                      marginBottom: "10px",
                      marginTop: "10px"
                    }}>
                    <Grid
                      container
                      direction="column"
                      item
                      xs={12}
                      md={12}
                      lg={12}
                      style={{ alignItems: "center" }}>
                      {/* Select to pay through credit/debit card */}
                      <Grid item>
                        <Image src={PaymentFailureImg} alt="img" />
                      </Grid>
                    </Grid>
                    <Grid
                      container
                      direction="column"
                      style={{
                        alignItems: "center",
                        marginBottom: "10px",
                        marginTop: "50px"
                      }}>
                      <Grid
                        item
                        className={styles.secondary_btn_text}
                        style={{ alignItems: "center", marginBottom: "50px" }}>
                        Oops!! Payment Failed
                      </Grid>
                      <Grid item className={styles.muted_text} style={{ alignItems: "center" }}>
                        Your payment has been declined.
                      </Grid>
                      <Grid item className={styles.muted_text} style={{ alignItems: "center" }}>
                        Amount will be refunded within 24 hr if deducted.
                      </Grid>
                      {errorMessage ? (
                        <Grid
                          item
                          className={styles.total_text}
                          style={{ alignItems: "center", marginTop: "20px" }}>
                          {errorMessage}
                        </Grid>
                      ) : null}
                    </Grid>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </DialogContent>
        </Dialog>
      )}
    </React.Fragment>
  )
}

const DialogContent = withStyles(() => ({
  root: {
    padding: "0px"
  }
}))(MuiDialogContent)

const useOptions = (type) => {
  const cardNumberOptions = useMemo(() => ({
    style: {
      base: {
        placeholder: "Enter Card Number",
        fontSize: "16px",
        color: "black",
        letterSpacing: "0.025em",
        fontFamily: "Source Code Pro, monospace",
        "::placeholder": {
          color: "#aab7c4"
        }
      },
      invalid: {
        color: "#9e2146"
      }
    },
    showIcon: true
  }))

  const cardExpiryOptions = useMemo(() => ({
    style: {
      base: {
        fontSize: "16px",
        color: "black",
        letterSpacing: "0.025em",
        fontFamily: "Source Code Pro, monospace",
        "::placeholder": {
          color: "#aab7c4"
        }
      },
      invalid: {
        color: "#9e2146"
      }
    }
  }))

  const cardCvvOptions = useMemo(() => ({
    style: {
      base: {
        fontSize: "16px",
        color: "black",
        letterSpacing: "0.025em",
        fontFamily: "Source Code Pro, monospace",
        "::placeholder": {
          color: "#aab7c4"
        }
      },
      invalid: {
        color: "#9e2146"
      }
    }
  }))
  if (type === "number") return cardNumberOptions
  if (type === "expiry") return cardExpiryOptions
  return cardCvvOptions
}

export default PaymentListing
