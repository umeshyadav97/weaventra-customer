import LoaderContent from "@local/components/Loader/LoaderContent"
import useCartConstroller from "@local/controllers/cart-controller.js/cart-controller"
import { useStyles } from "@local/styles/cartStyles"
import { Grid } from "@mui/material"
import { useRouter } from "next/router"
import React, { useEffect } from "react"
import { Elements } from "@stripe/react-stripe-js"
import ErrorPage from "@local/components/ErrorPage"
import { loadStripe } from "@stripe/stripe-js"
import CartListing from "@local/components/cartComponents/cartListing"
import PaymentDetails from "@local/components/cartComponents/PaymentDetails"
import ShippingAddress from "@local/components/cartComponents/shippingAddress"
import AddAddress from "@local/components/cartComponents/addAddress"
import EditAddress from "@local/components/cartComponents/editAddress"
import PaymentListing from "@local/components/cartComponents/PaymentComponents/paymentListing"

const Cart = () => {
  const {
    isLoggedIn,
    activeTab,
    fetchCartItems,
    isApiError,
    loading,
    total,
    payment,
    record,
    handleProceedToCheckout,
    handleChangeQuantity,
    handleRemoveItem,
    address,
    addressId,
    handleAddressSelection,
    handleDeleteAddress,
    confirmDelete,
    setConfirmDelete,
    handleActiveTab,
    handleProceedToPayment,
    editaddressId,
    list,
    handleOrderSuccess,
    onlyCustom
  } = useCartConstroller()
  const router = useRouter()
  const styles = useStyles()

  useEffect(() => {
    if (isLoggedIn && activeTab === "cart") {
      fetchCartItems()
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  useEffect(() => {
    if (typeof window !== "undefined" && !isLoggedIn) {
      router.push("/auth/login")
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {isApiError ? (
        <ErrorPage code="500" header="Server is down!" />
      ) : (
        <Grid container className={styles.container}>
          {loading ? (
            <LoaderContent />
          ) : (
            <>
              {activeTab === "cart" && (
                <Grid container className={total > 0 ? styles.box : ""}>
                  <CartListing
                    record={record}
                    total={total}
                    handleChangeQuantity={handleChangeQuantity}
                    handleRemoveItem={handleRemoveItem}
                  />
                  {!!total && (
                    <Grid container spacing={3} className={styles.cart_box}>
                      <Grid item>
                        <PaymentDetails
                          data={payment}
                          btnText={"Proceed to Checkout"}
                          handleClick={handleProceedToCheckout}
                        />
                      </Grid>
                    </Grid>
                  )}
                </Grid>
              )}
              {activeTab === "shipping" && (
                <Grid container spacing={2} className={styles.box}>
                  <Grid item>
                    <ShippingAddress
                      record={address}
                      addressId={addressId}
                      handleAddressSelection={handleAddressSelection}
                      handleDelete={handleDeleteAddress}
                      confirmDelete={confirmDelete}
                      setConfirmDelete={setConfirmDelete}
                      handleTab={handleActiveTab}
                    />
                  </Grid>
                  <Grid item>
                    <Grid container direction="column" className={styles.shipping_box}>
                      <PaymentDetails
                        data={payment}
                        btnText={"Proceed to Payment"}
                        handleClick={handleProceedToPayment}
                        hideButton={!addressId}
                      />
                    </Grid>
                  </Grid>
                </Grid>
              )}
              {activeTab === "add-address" && (
                <Grid container>
                  <AddAddress handleTab={handleActiveTab} />
                </Grid>
              )}
              {activeTab === "edit-address" && (
                <Grid container>
                  <EditAddress handleTab={handleActiveTab} id={editaddressId} />
                </Grid>
              )}
              {activeTab === "payment" && (
                <Grid container spacing={2} className={styles.box}>
                  <Grid item>
                    <Elements stripe={loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY)}>
                      <PaymentListing
                        record={record}
                        cartItems={list}
                        payment={payment}
                        addressId={addressId}
                        handleTab={handleActiveTab}
                        handleOrderSuccess={handleOrderSuccess}
                        onlyCustom={onlyCustom}
                      />
                    </Elements>
                  </Grid>
                  <Grid item>
                    <Grid container direction="column" className={styles.shipping_box}>
                      <PaymentDetails data={payment} hideButton={true} />
                    </Grid>
                  </Grid>
                </Grid>
              )}
            </>
          )}
        </Grid>
      )}
    </React.Fragment>
  )
}

export default Cart
