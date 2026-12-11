import { Breadcrumbs, Button, Grid, Typography, useMediaQuery } from "@mui/material"
import React, { useEffect } from "react"
import Image from "next/image"
import DeleteModal from "../Modal/DeleteModal"
import { useStyles } from "@local/styles/cartStyles"
import { useRouter } from "next/router"
import DeleteIcon from "@local/assets/images/icons/delete-gomble.svg"
import EditIcon from "@local/assets/images/icons/editImage.svg"
import Radio from "../Radio"
import AddressImage from "@local/assets/images/icons/No-addresses-saved.svg"

const ShippingAddress = ({
  record,
  addressId,
  handleTab,
  handleAddressSelection,
  handleDelete,
  confirmDelete,
  setConfirmDelete
}) => {
  const router = useRouter()
  const styles = useStyles()
  const MOBILE_SCREEN = useMediaQuery("(max-width:600px)")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <React.Fragment>
      <Grid container item style={{ marginBottom: "auto" }}>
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
          <Typography className={styles.breadcrumbs_text}>Shipping</Typography>
        </Breadcrumbs>
        {record?.length ? (
          <>
            <Grid container item justifyContent="space-between" className={styles.header_border}>
              <Grid item>
                <Typography variant="h4" className={styles.header}>
                  {MOBILE_SCREEN ? "Select Address" : "Select Delivery Address"}
                </Typography>
              </Grid>
              <Grid item>
                <Button
                  className={styles.outline_sec_btn}
                  wide={!MOBILE_SCREEN}
                  onClick={() => handleTab("add-address")}>
                  <Typography variant="h4" className={styles.side_header}>
                    {MOBILE_SCREEN ? "Add Address" : "Add new Address"}
                  </Typography>
                </Button>
              </Grid>
            </Grid>
            <Grid container spacing={2} className={styles.cart_container}>
              {record?.map((item) => (
                <Grid
                  item
                  container
                  xs={12}
                  mt={2}
                  className={styles.address_card}
                  key={item.id}
                  style={{
                    border: item.id === addressId ? "2px solid var(--color-primary)" : "",
                    borderRadius: item.id === addressId ? "8px" : ""
                  }}>
                  <Grid item container xs={1}>
                    <Radio
                      isOn={item.id === addressId}
                      onToggle={() => handleAddressSelection(item.id)}
                      style={{ alignItems: "baseline" }}
                    />
                  </Grid>
                  <Grid item container direction="column" xs={12} sm={11} spacing={1}>
                    <Grid
                      item
                      container
                      justifyContent="space-between"
                      direction={MOBILE_SCREEN ? "column-reverse" : "row"}>
                      <Grid item xs={12} sm={8}>
                        <Typography variant="h4" className={styles.side_header}>
                          {`${item.first_name} ${item.last_name}`}
                        </Typography>
                      </Grid>
                      <Grid itemType="" xs={12} sm={4} className={styles.address_action_buttons}>
                        <Grid container spacing={2} justifyContent="flex-end">
                          {/* Delete btn */}
                          <Grid item>
                            <div className={styles.icon} onClick={() => setConfirmDelete(item)}>
                              <Image src={DeleteIcon} alt="Remove" />
                            </div>
                          </Grid>
                          {/* Edit btn */}
                          <Grid item>
                            <div
                              className={styles.icon}
                              onClick={() => handleTab("edit-address", item.id)}>
                              <Image src={EditIcon} alt="Edit" />
                            </div>
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid item>{`${item.address_one}`}</Grid>
                    <Grid item>{item.address_two}</Grid>
                    <Grid item>{`${item.city}, ${item.state}`}</Grid>
                    <Grid item>{`${item.country} - ${item.zip_code}`}</Grid>

                    <Grid item>{`Phone: ${item.country_code}-${item.phone}`}</Grid>
                    <Grid item>{item.email}</Grid>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </>
        ) : (
          <>
            {/* Heading */}
            <Grid container item justifyContent="flex-start">
              <Grid item>
                <Typography variant="h4" className={styles.header}>
                  {MOBILE_SCREEN ? "Select Address" : "Select Delivery Address"}
                </Typography>
              </Grid>
            </Grid>
            <Grid container item xs={12} direction="column" alignItems="center" spacing={4}>
              <Grid item>
                <Image
                  src={AddressImage}
                  alt="No Address Found"
                  className={styles.empty_address_image}
                />
              </Grid>
              <Grid item>
                <Typography variant="h4" className={styles.side_header}>
                  No Addresses found
                </Typography>
              </Grid>
              <Grid item>
                <Button
                  className={styles.outline_sec_btn}
                  wide={!MOBILE_SCREEN}
                  onClick={() => handleTab("add-address")}>
                  <Typography variant="h4" className={styles.side_header}>
                    {MOBILE_SCREEN ? "Add Address" : "Add new Address"}
                  </Typography>
                </Button>
              </Grid>
            </Grid>
          </>
        )}
        <DeleteModal
          open={!!confirmDelete}
          title="Delete Address"
          description={`Are you sure you want to delete this Address ?`}
          handleClose={() => setConfirmDelete(false)}
          handleSubmit={handleDelete}
        />
      </Grid>
    </React.Fragment>
  )
}

export default ShippingAddress
