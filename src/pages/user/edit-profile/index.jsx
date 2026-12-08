import React, { useEffect } from "react"
import {
  Breadcrumbs,
  Button,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import useProfileController from "@local/controllers/privateControllers/profile.controller"
import InputField from "@local/components/InputField"
import Image from "next/image"
import LoaderContent from "@local/components/Loader/LoaderContent"
import { useRouter } from "next/router"
import Loader from "@local/components/Loader/Loader"
import { useStyles } from "@local/styles/profileStyles"
import EditIcon from "@local/assets/images/icons/editImage.svg"
import { withStyles } from "@mui/styles"
import DefaultImage from "@local/assets/images/image/PlaceHolder.png"
import Verified from "@local/assets/images/icons/Valid.svg"
import MuiPhoneNumber from "material-ui-phone-number"
import CropModal from "@local/components/cropModal/CropModal"
import DeleteModal from "@local/components/Modal/DeleteModal"

function Profile() {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const {
    loading,
    sending,
    handleClick,
    anchorEl,
    handleClose,
    handleFileChange,
    handleCancelModal,
    imageLoader,
    handleChange,
    errors,
    cropModal,
    open,
    file,
    handleCropImage,
    handleCropModal,
    changeImage,
    cancelModal,
    setCancelModal,
    handleRemoveImage,
    handleCountryCode,
    handleUpdateProfile,
    isPhoneVerified,
    verifyOtpBtn,
    handleVerifyOTP,
    sendOtpBtn,
    setOtp,
    verifyOtp,
    handleSendOTP,
    fetchRecord,
    record,
    otp,
    setVerifyOtpBtn,
    original,
    setSendOtpBtn,
    setIsPhoneVerified,
    setVerifyOtp,
    handleUpdateProfileImage
  } = useProfileController()
  const router = useRouter()
  const styles = useStyles()

  const navigate = (route) => {
    router.push(route)
  }

  useEffect(() => {
    if (otp.length >= 6) {
      setVerifyOtpBtn(true)
    } else {
      setVerifyOtpBtn(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp])

  // Activating the send-otp button when user changes phone/country-code
  useEffect(() => {
    // eslint-disable-next-line no-extra-boolean-cast
    if (!!original) {
      if (
        (record?.country_code !== original?.country_code || record?.phone !== original?.phone) &&
        record?.country_code !== "+" &&
        record?.phone !== "" &&
        record?.phone?.length > 6
      ) {
        setSendOtpBtn(true)
      } else {
        setSendOtpBtn(false)
      }
      if (record?.country_code === original?.country_code && record?.phone === original?.phone) {
        setIsPhoneVerified(true)
        setVerifyOtp(false)
      } else {
        setIsPhoneVerified(false)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [record?.country_code, record?.phone])

  // Triggers update profile everytime image id edited/removed
  useEffect(() => {
    // eslint-disable-next-line no-extra-boolean-cast
    if (!!original) {
      if (record?.profile_picture !== original?.profile_picture) {
        handleUpdateProfileImage()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [record?.profile_picture])

  useEffect(() => {
    if (isLoggedIn) {
      fetchRecord()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      {loading ? (
        <LoaderContent />
      ) : (
        <Grid container className={styles.container}>
          <Breadcrumbs aria-label="breadcrumb">
            <Grid item onClick={() => navigate("/user/dashboard")}>
              <Typography className={styles.Link}>Home</Typography>
            </Grid>
            <Grid item>
              <Typography className={styles.Link}>Edit Profile</Typography>
            </Grid>
          </Breadcrumbs>
          {sending && <Loader />}
          {/* Heading */}
          <Grid container item>
            <Grid item>
              <Typography variant="h4" className={styles.header}>
                Edit Profile
              </Typography>
            </Grid>
          </Grid>
          <Grid container direction="row">
            {/* Profile Photo for safari small screen */}
            <Grid
              item
              container
              direction="column"
              xs={12}
              md={5}
              alignItems="center"
              className={styles.mobile_profile_container}>
              <Grid className={styles.image_container}>
                <div className={styles.top_right}>
                  {record.profile_picture && (
                    <IconButton
                      aria-label="more"
                      aria-controls="long-menu"
                      aria-haspopup="true"
                      onClick={handleClick}>
                      <Image src={EditIcon} alt="Edit" />
                    </IconButton>
                  )}
                  <StyledMenu
                    id="long-menu"
                    anchorEl={anchorEl}
                    keepMounted
                    open={open}
                    onClose={handleClose}>
                    <input
                      type="file"
                      id="upload-button"
                      style={{ display: "none" }}
                      onChange={handleFileChange}
                      accept="image/x-png,image/jpeg"
                    />
                    <label htmlFor="upload-button">
                      <MenuItem>Edit Photo</MenuItem>
                    </label>
                    <MenuItem onClick={handleCancelModal}>
                      <Typography className={styles.danger}>Remove Photo</Typography>
                    </MenuItem>
                  </StyledMenu>
                </div>
                {imageLoader ? (
                  <CircularProgress color="secondary" className={styles.image_loader} />
                ) : (
                  <Image
                    className={styles.profile_image}
                    src={record.profile_picture_url || DefaultImage}
                    alt="Profile"
                    height={178}
                    width={178}
                  />
                )}
              </Grid>
              {!record.profile_picture && (
                <Grid container justifyContent="center">
                  <Button className={styles.outline_sec_btn}>
                    <label htmlFor="upload-button">
                      <Typography variant="h4" className={styles.sideHeader}>
                        Upload Photo
                      </Typography>
                    </label>
                  </Button>
                </Grid>
              )}
            </Grid>
            {/* Personal Details */}
            <Grid container item xs={12} sm={8} md={7} className={styles.details}>
              {/* First Name */}
              <Grid item className={styles.input_field}>
                <Typography variant="h4" className={styles.label}>
                  First Name
                </Typography>
                <InputField
                  id="first_name"
                  type="text"
                  placeholder="Enter First Name"
                  variant="outlined"
                  onChange={handleChange("first_name")}
                  value={record.first_name}
                  fullWidth
                  error={!errors.first_name.valid}
                  helperText={!errors.first_name.valid ? errors.first_name.message : " "}
                />
              </Grid>
              {/* Last Name */}
              <Grid item className={styles.input_field}>
                <Typography variant="h4" className={styles.label}>
                  Last Name
                </Typography>
                <InputField
                  id="last_name"
                  type="text"
                  placeholder="Enter Last Name"
                  variant="outlined"
                  onChange={handleChange("last_name")}
                  value={record.last_name}
                  fullWidth
                  error={!errors.last_name.valid}
                  helperText={!errors.last_name.valid ? errors.last_name.message : " "}
                />
              </Grid>
              {/* Email Address */}
              <Grid item className={styles.input_field}>
                <Typography variant="h4" className={styles.label}>
                  Email Address
                </Typography>
                <InputField
                  id="email"
                  type="text"
                  disabled
                  placeholder="Enter Email Address"
                  variant="outlined"
                  onChange={handleChange("email")}
                  value={record.email}
                  fullWidth
                  error={!errors.email.valid}
                  helperText={!errors.email.valid ? errors.email.message : " "}
                />
              </Grid>
              {/* Gender */}
              <Grid item className={styles.input_field}>
                <Typography variant="h4" className={styles.label}>
                  Gender
                </Typography>
                <RadioGroup
                  row
                  aria-label="gender"
                  name="gender"
                  value={
                    record.gender === "male" ? "male" : record.gender === "female" ? "female" : ""
                  }
                  onChange={handleChange("gender")}>
                  <FormControlLabel
                    value="male"
                    control={<Radio className={styles.gender_text} />}
                    label="Male"
                  />
                  <FormControlLabel value="female" control={<Radio />} label="Female" />
                </RadioGroup>
              </Grid>
            </Grid>
            {/* Profile Photo */}
            <Grid
              item
              container
              direction="column"
              xs={12}
              sm={4}
              md={5}
              alignItems="center"
              className={styles.profile_container}>
              <Grid className={styles.image_container}>
                <div className={styles.top_right}>
                  {record.profile_picture && (
                    <IconButton
                      aria-label="more"
                      aria-controls="long-menu"
                      aria-haspopup="true"
                      onClick={handleClick}>
                      <Image src={EditIcon} alt="Edit" />
                    </IconButton>
                  )}
                  <StyledMenu
                    id="long-menu"
                    anchorEl={anchorEl}
                    keepMounted
                    open={open}
                    onClose={handleClose}>
                    <input
                      type="file"
                      id="upload-button"
                      style={{ display: "none" }}
                      onChange={handleFileChange}
                      accept="image/x-png,image/jpeg"
                    />
                    <label htmlFor="upload-button">
                      <MenuItem>Edit Photo</MenuItem>
                    </label>
                    <MenuItem onClick={handleCancelModal}>
                      <Typography className={styles.danger}>Remove Photo</Typography>
                    </MenuItem>
                  </StyledMenu>
                </div>
                {imageLoader ? (
                  <CircularProgress color="secondary" className={styles.image_loader} />
                ) : (
                  <Image
                    className={styles.profile_image}
                    src={record.profile_picture_url || DefaultImage}
                    alt="Profile"
                    height={178}
                    width={178}
                  />
                )}
              </Grid>
              {!record.profile_picture && (
                <Grid>
                  <Button className={styles.outline_sec_btn}>
                    <label htmlFor="upload-button">
                      <Typography variant="h4" className={styles.sideHeader}>
                        Upload Photo
                      </Typography>
                    </label>
                  </Button>
                </Grid>
              )}
            </Grid>
          </Grid>
          {/* Crop Modal */}
          {cropModal && (
            <CropModal
              open={cropModal}
              imgSrc={file}
              handleClose={() => handleCropModal(false)}
              handleSubmit={handleCropImage}
              changeImage={changeImage}
            />
          )}
          <DeleteModal
            open={cancelModal}
            title="Delete Profile Image"
            description={`Are you sure you want to remove this profile image ?`}
            handleClose={() => setCancelModal(false)}
            handleSubmit={handleRemoveImage}
          />
          {/* Update Btn */}
          <Grid container item>
            <Button
              type="submit"
              onClick={handleUpdateProfile}
              className={`${styles.updateBtn} ${styles.outline_btn}`}>
              <Typography variant="h4" className={styles.sideHeader}>
                Update Profile
              </Typography>
            </Button>
          </Grid>
          {/* Country Code + Phone No */}
          <Grid container item xs={12} md={7} style={{ marginTop: 30 }}>
            <Typography variant="h4" className={styles.label}>
              Phone Number
            </Typography>
            <Grid container item spacing={2}>
              {/* Country Code */}
              <Grid item xs={10} sm={2}>
                <MuiPhoneNumber
                  id="countrycode"
                  variant="outlined"
                  size="large"
                  onChange={handleCountryCode}
                  value={record.country_code}
                  defaultCountry={"us"}
                  style={{ marginTop: "2px" }}
                />
              </Grid>
              {/* Phone no. */}
              <Grid item xs={10} sm={4}>
                <InputField
                  id="phone"
                  type="number"
                  variant="outlined"
                  placeholder="Enter phone number"
                  fullWidth
                  onChange={handleChange("phone")}
                  value={record.phone}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment>
                        <IconButton>
                          {isPhoneVerified && <Image src={Verified} alt="Valid" />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              {/* Send OTP */}
              <Grid item xs={12} sm={6}>
                <Button
                  disabled={!sendOtpBtn}
                  type="submit"
                  onClick={handleSendOTP}
                  className={`${styles.verifyBtn} ${styles.outline_btn}`}
                  style={{
                    color: !sendOtpBtn ? "#A4B3CC" : "#FFFFFF",
                    background: !sendOtpBtn ? "#DFE7F5" : "#FC68A2",
                    border: !sendOtpBtn ? "2px solid #DFE7F5" : "2px solid #FC68A2",
                    "&:hover": {
                      background: !sendOtpBtn ? "#DFE7F5" : "#FC68A2",
                      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
                    }
                  }}>
                  <Typography variant="h4" className={styles.sideHeader}>
                    Send OTP
                  </Typography>
                </Button>
              </Grid>
            </Grid>
            <Typography variant="h4" className={styles.otpHelperText}>
              OTP will be sent to your number for verification
            </Typography>
            {verifyOtp && (
              <Grid container item spacing={2} style={{ marginTop: 15 }}>
                {/* Verification Otp */}
                <Grid item>
                  <InputField
                    id="otp"
                    type="text"
                    placeholder="Enter OTP"
                    variant="outlined"
                    onChange={(e) => setOtp(e.target.value)}
                    value={otp}
                    fullWidth
                  />
                </Grid>
                {/* Verify OTP */}
                <Grid item>
                  <Button
                    disabled={!verifyOtpBtn}
                    type="submit"
                    onClick={handleVerifyOTP}
                    className={`${styles.verifyBtn} ${styles.outline_btn}`}
                    style={{
                      color: !verifyOtpBtn ? "#A4B3CC" : "#FFFFFF",
                      background: !verifyOtpBtn ? "#DFE7F5" : "#FC68A2",
                      border: !verifyOtpBtn ? "2px solid #DFE7F5" : "2px solid #FC68A2",
                      "&:hover": {
                        background: !verifyOtpBtn ? "#DFE7F5" : "#FC68A2",
                        boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
                      }
                    }}>
                    <Typography variant="h4" className={styles.sideHeader}>
                      Verify OTP
                    </Typography>
                  </Button>
                </Grid>
              </Grid>
            )}
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  )
}

const ITEM_HEIGHT = 48
const StyledMenu = withStyles({
  paper: {
    border: "1.4px solid #DFE7F5",
    maxHeight: ITEM_HEIGHT * 4.5,
    paddingTop: "10px",
    paddingBottom: "10px",
    width: "20ch"
  }
})((props) => (
  <Menu
    elevation={0}
    getContentAnchorEl={null}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "center"
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "left"
    }}
    {...props}
  />
))

export default Profile
