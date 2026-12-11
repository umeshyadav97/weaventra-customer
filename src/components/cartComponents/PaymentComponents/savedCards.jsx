import PrimaryButton from "@local/components/Buttons/PrimaryButton"
import InputField from "@local/components/InputField"
import LoaderContent from "@local/components/Loader/LoaderContent"
import DeleteModal from "@local/components/Modal/DeleteModal"
import useSavedCardConstroller from "@local/controllers/cart-controller.js/saved-card-controller"
import { useStyles } from "@local/styles/cartStyles"
import { Button, Grid, Typography } from "@mui/material"
import Image from "next/image"
import React, { useEffect } from "react"
import NoSavedCards from "@local/assets/images/icons/paymentIcons/No-saved-card.svg"
import Loader from "@local/components/Loader/Loader"
import Radio from "@local/components/Radio"

const SavedCards = ({
  cartItems,
  payment,
  addressId,
  handleOrderSuccess,
  onlyCustom,
  handlePaymentFailure
}) => {
  const {
    updating,
    loading,
    cards,
    activeCard,
    cvv,
    confirmDelete,
    isDisabled,
    fetchSavedCards,
    setConfirmDelete,
    handleCvvChange,
    handleToggle,
    handleDelete,
    handleSubmit
  } = useSavedCardConstroller()
  const styles = useStyles()

  useEffect(() => {
    fetchSavedCards()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {updating && <Loader />}
      {loading ? (
        <LoaderContent />
      ) : (
        <>
          <Grid container style={{ marginBottom: 20 }}>
            <Typography variant="h4" className={styles.side_header}>
              SAVED CARDS
            </Typography>
          </Grid>
          <Grid container direction="column" style={{ width: "90%" }}>
            {cards.length ? (
              <>
                {cards.map((item) => (
                  <Grid item container key={item.id} className={styles.saved_card}>
                    <Grid item container>
                      <Grid item>
                        <Radio
                          isOn={item.id === activeCard}
                          onToggle={() => handleToggle(item.id)}
                        />
                      </Grid>
                      <Grid item>
                        <Image
                          src={item.card_type}
                          alt={item.card.brand}
                          className={styles.brand_icon}
                        />
                      </Grid>
                      <Grid item>
                        <Typography
                          className={
                            styles.card_no
                          }>{`XXXX-XXXX-XXXX-${item.card.last4}`}</Typography>
                        {item.id === activeCard && (
                          <Typography className={styles.card_name}>
                            {item?.billing_details?.name || ""}
                          </Typography>
                        )}
                      </Grid>
                      <Grid item style={{ marginLeft: "auto" }}>
                        {item.id === activeCard && (
                          <InputField
                            id="cvv"
                            type="password"
                            placeholder="CVC"
                            variant="outlined"
                            onChange={handleCvvChange}
                            value={cvv}
                            style={{ width: "96px" }}
                          />
                        )}
                      </Grid>
                      {item.id === activeCard && (
                        <Grid container spacing={2} style={{ marginTop: 20 }}>
                          <Grid item xs={12} sm={6}>
                            <Button
                              variant="outlined"
                              className={styles.remove_btn}
                              onClick={() => setConfirmDelete(item)}>
                              <Typography variant="h4" className={styles.paymnet_mode_text}>
                                Remove
                              </Typography>
                            </Button>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <PrimaryButton
                              type="submit"
                              style={{
                                color: isDisabled ? "#A4B3CC" : "#FFFFFF",
                                background: isDisabled ? "var(--color-border)" : "var(--color-primary)",
                                border: isDisabled ? "2px solid var(--color-border)" : "2px solid var(--color-primary)",
                                "&:hover": {
                                  background: isDisabled ? "var(--color-border)" : "var(--color-primary)",
                                  boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
                                }
                              }}
                              className={styles.outline_wide_btn}
                              fullWidth
                              disabled={isDisabled}
                              isDisabled={isDisabled}
                              onClick={() =>
                                handleSubmit(
                                  payment,
                                  handlePaymentFailure,
                                  addressId,
                                  onlyCustom,
                                  handleOrderSuccess,
                                  cartItems
                                )
                              }>
                              <Typography variant="h4" className={styles.side_header}>
                                Pay Now
                              </Typography>
                            </PrimaryButton>
                          </Grid>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>
                ))}
              </>
            ) : (
              <Grid container item direction="column" alignItems="center">
                <Grid item>
                  <Image
                    src={NoSavedCards}
                    alt="Empty Saved Cards"
                    className={styles.empty_card_image}
                  />
                </Grid>
                <Grid item className={styles.first_line}>
                  <Typography variant="h4" className={styles.side_header}>
                    You have no cards saved!!
                  </Typography>
                </Grid>
                <Grid item className={styles.muted_line}>
                  <Typography variant="h4" className={styles.muted_text}>
                    Add a new card for speedy checkout.
                  </Typography>
                </Grid>
              </Grid>
            )}
          </Grid>
          <DeleteModal
            open={!!confirmDelete}
            title="Delete Card"
            description={`Are you sure you want to delete this Card ?`}
            handleClose={() => setConfirmDelete(false)}
            handleSubmit={handleDelete}
          />
        </>
      )}
    </React.Fragment>
  )
}

export default SavedCards
