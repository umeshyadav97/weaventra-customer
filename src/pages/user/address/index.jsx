import LoaderContent from "@local/components/Loader/LoaderContent"
import DeleteModal from "@local/components/Modal/DeleteModal"
import { capitalize, capitalizeStr } from "@local/helpers/textUtils"
import { Breadcrumbs, Button, Grid, Typography, useMediaQuery } from "@mui/material"
import React, { useEffect } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { useStyles } from "@local/styles/addressStyles"
import { useRouter } from "next/router"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import PaginationLoader from "@local/components/Loader/PaginationLoader"
import Image from "next/image"
import DeleteIcon from "@local/assets/images/icons/delete-gomble.svg"
import EditIcon from "@local/assets/images/icons/editImage.svg"
import AddressImage from "@local/assets/images/icons/No-addresses-saved.svg"
import StorageManager from "@local/storage/StorageManager"
import useAddressConstroller from "@local/controllers/privateControllers/address.controller"

const Address = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const {
    loading,
    address,
    confirmDelete,
    setConfirmDelete,
    fetchSavedAddresses,
    handleDeleteAddress,
    handleDefault
  } = useAddressConstroller()
  const matches = useMediaQuery("(max-width:600px)")
  const router = useRouter()
  const styles = useStyles()
  const navigate = (route) => {
    router.push(route)
  }

  useEffect(() => {
    if (isLoggedIn) {
      fetchSavedAddresses()
      window.scrollTo(0, 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      <Grid container className={styles.container}>
        <Breadcrumbs aria-label="breadcrumb">
          <Grid item>
            <Typography className={styles.Link}>Home</Typography>
          </Grid>
          <Grid item>
            <Typography className={styles.Link}>Saved Address</Typography>
          </Grid>
        </Breadcrumbs>
        {!loading ? (
          <>
            {address.length ? (
              <>
                {/* Heading */}
                <Grid container item justifyContent="space-between" alignItems="center">
                  <Grid item>
                    <Typography variant="h4" className={styles.header}>
                      Saved Addresses
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Button
                      isSecondary={true}
                      className={`${styles.newAddressBtn} ${styles.outline_sec_btn}`}
                      onClick={() => router.push("/user/address/add-new-address")}>
                      <Typography variant="h4" className={styles.sideHeader}>
                        Add new Address
                      </Typography>
                    </Button>
                  </Grid>
                </Grid>
                <div className={styles.infinite_scroll}>
                  <InfiniteScroll
                    dataLength={address.length} //This is important field to render the next data
                    // next={fetchMoreData}
                    // hasMore={hasMore}
                    loader={<PaginationLoader />}
                    style={{ overflow: "hidden" }}>
                    <Grid container className={styles.card}>
                      {/* Card */}
                      {address.map((item) => (
                        <Grid
                          container
                          item
                          xs={12}
                          direction="column"
                          spacing={1}
                          className={styles.box}
                          key={item.id}
                          style={{
                            backgroundColor: item.is_default ? "#FFECF1" : "",
                            border: item.is_default ? "2px solid #FC68A2" : ""
                          }}>
                          <Grid
                            item
                            direction={matches ? "column-reverse" : "row"}
                            container
                            justifyContent="space-between">
                            <Grid item xs={12} sm={7}>
                              <Typography variant="h4" className={styles.sideHeader}>
                                {`${capitalizeStr(item.first_name)} ${capitalize(item.last_name)}`}
                              </Typography>
                            </Grid>
                            <Grid
                              item
                              container
                              xs={12}
                              sm={5}
                              spacing={2}
                              justifyContent="flex-end"
                              className={styles.action_buttons}>
                              {!item.is_default && (
                                <Grid item>
                                  <Button
                                    variant="outlined"
                                    className={styles.btn}
                                    style={{
                                      border: "2px solid #FC68A2",
                                      width: 125
                                    }}
                                    onClick={() => handleDefault(item)}>
                                    <Typography variant="h4" className={styles.btnText}>
                                      Mark Default
                                    </Typography>
                                  </Button>
                                </Grid>
                              )}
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
                                  onClick={() =>
                                    router.push({
                                      pathname: `/user/address/edit-address`,
                                      query: {
                                        ID: item.id
                                      }
                                    })
                                  }>
                                  <Image src={EditIcon} alt="Edit" />
                                </div>
                              </Grid>
                            </Grid>
                          </Grid>
                          <Grid item>{`${item.address_one}`}</Grid>
                          <Grid item>{item.address_two}</Grid>
                          <Grid item>{`${item.city}, ${item.state}`}</Grid>
                          <Grid item>{`${item.country} - ${item.zip_code}`}</Grid>

                          <Grid item>{`Phone: ${item.country_code}-${item.phone}`}</Grid>
                        </Grid>
                      ))}
                      <DeleteModal
                        open={!!confirmDelete}
                        title="Delete Address"
                        description={`Are you sure you want to delete this Address ?`}
                        handleClose={() => setConfirmDelete(false)}
                        handleSubmit={handleDeleteAddress}
                      />
                    </Grid>
                  </InfiniteScroll>
                </div>
              </>
            ) : (
              <>
                {/* Heading */}
                <Grid container item justifyContent="flex-start">
                  <Grid item>
                    <Typography variant="h4" className={styles.header}>
                      Saved Addresses
                    </Typography>
                  </Grid>
                </Grid>
                <Grid container item xs={12} direction="column" alignItems="center" spacing={4}>
                  <Grid item>
                    <Image src={AddressImage} alt="No Address Found" className={styles.image} />
                  </Grid>
                  <Grid item>
                    <Typography variant="h4" className={styles.sideHeader}>
                      No Addresses found
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Button
                      className={styles.addressBtn}
                      onClick={() => router.push("/user/address/add-new-address")}>
                      <Typography variant="h4" className={styles.sideHeader}>
                        Add New Address
                      </Typography>
                    </Button>
                  </Grid>
                </Grid>
              </>
            )}
          </>
        ) : (
          <Grid item xs={12} mt={3}>
            <LoaderContent />
          </Grid>
        )}
      </Grid>
    </React.Fragment>
  )
}

export default Address
