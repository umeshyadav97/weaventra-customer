import React, { useEffect } from "react"
import { Breadcrumbs, Button, FormHelperText, Grid, IconButton, MenuItem, Typography } from "@mui/material"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import MuiPhoneNumber from "material-ui-phone-number"
import { useRouter } from "next/navigation"
import { useStyles } from "@local/styles/cartStyles"
import useAddAddressConstroller from "@local/controllers/cart-controller.js/add-address-controller"
import PhoneInputField from "@local/components/PhoneInputField"
import Dropdown from "@local/components/dropdown"
import Checkbox from "@local/components/Checkbox"
import InputField from "@local/components/InputField"

const AddNewAddress = () => {
  const {
    handleChange,
    record,
    errors,
    handleCountryCode,
    handleCountryChange,
    countries,
    states,
    handleCheckBox,
    handleAddAddress,
    // fetchCountries,
    handleStateChange
  } = useAddAddressConstroller()
  const router = useRouter()
  const styles = useStyles()

  // useEffect(() => {
  //   fetchCountries()
  //   window.scrollTo(0, 0)
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])

  useEffect(() => {
    if (record.country) {
      handleStateChange(record.country)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [record.country])
  return (
    <React.Fragment>
      <Grid container className={styles.address_container}>
        {/* Breadcrumbs */}
        <Breadcrumbs separator="/" aria-label="breadcrumb" className={styles.breadcrumbs}>
          <Typography
            className={styles.breadcrumbs_text}
            onClick={() => router.push("/user/dashboard")}>
            Home
          </Typography>
          <Typography
            className={styles.breadcrumbs_text}
            onClick={() => router.push("/user/address")}>
            Saved Address
          </Typography>
          <Typography className={styles.breadcrumbs_text}>Add New Address</Typography>
        </Breadcrumbs>
        {/* Heading */}
        <Grid container item className={styles.header_box}>
          <Grid container item xs={12} alignItems="center" mb={2}>
            <Grid item>
              <IconButton
                aria-label="Back to saved addresses"
                className={styles.back_btn}
                onClick={() => router.push("/user/address")}>
                <ArrowBackIcon fontSize="small" />
              </IconButton>
            </Grid>
            <Grid item>
              <Typography component="h1" className={styles.add_header}>
                Add New Address
              </Typography>
              <Typography className={styles.form_subtitle}>
                Add your delivery details to make checkout quick and easy.
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        {/* Personal Details */}
        <Grid container item xs={12} sm={9} md={8} className={styles.border}>
          {/* Header */}
          <Grid container item mt={1}>
            <Typography component="h2" className={styles.address_section_header}>
              Personal Details
            </Typography>
          </Grid>
          <Grid container item spacing={3} mt={1}>
            {/* First Name */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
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
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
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
          </Grid>
          <Grid container item spacing={2} mt={1}>
            {/* Country Code + Phone No */}
            <Grid item xs={12} sm={10} md={8} lg={6}>
              <Typography className={styles.add_label}>
                Phone Number
              </Typography>
              <Grid container spacing={2}>
                {/* Country Code */}
                <Grid item xs={4}>
                  <MuiPhoneNumber
                    id="countrycode"
                    variant="outlined"
                    size="small"
                    onChange={handleCountryCode}
                    value={record.country_code}
                    error={!errors.country_code.valid}
                    helperText={!errors.country_code.valid ? errors.country_code.message : " "}
                    defaultCountry={"us"}
                    style={{ marginTop: "2px" }}
                  />
                </Grid>
                {/* Phone no. */}
                <Grid item xs={8}>
                  <PhoneInputField
                    id="phone"
                    variant="outlined"
                    placeholder="Enter phone number"
                    fullWidth
                    onChange={handleChange("phone")}
                    value={record.phone}
                    error={!errors.phone.valid}
                    helperText={!errors.phone.valid ? errors.phone.message : " "}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        {/* Address Details */}
        <Grid container item xs={12} sm={9} md={8} className={styles.border}>
          {/* Header */}
          <Grid container item className={styles.detailHeader}>
            <Typography component="h2" className={styles.address_section_header}>
              Address Details
            </Typography>
          </Grid>
          {/* Country & State */}
          <Grid container item spacing={2} mt={1}>
            {/* Country */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                Country
              </Typography>
              <Dropdown
                variant="outlined"
                labelId="dropdown-label"
                id="country"
                size="small"
                defaultValue="-1"
                fullWidth
                style={{ padding: "2px" }}
                onChange={handleCountryChange}>
                <MenuItem value={"-1"}>Select Country</MenuItem>
                {countries.map((countryData) => (
                  <MenuItem key={countryData.name} value={countryData.name}>
                    {countryData.name}
                  </MenuItem>
                ))}
              </Dropdown>
              <FormHelperText error={!errors.country.valid} className={styles.helper}>
                {!errors.country.valid ? errors.country.message : " "}
              </FormHelperText>
            </Grid>
            {/* State/Province */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                State/Province
              </Typography>
              <Dropdown
                variant="outlined"
                labelId="dropdown-label"
                id="state"
                size="small"
                value={record.state}
                defaultValue="-1"
                fullWidth
                style={{ padding: "2px" }}
                onChange={handleChange("state")}>
                <MenuItem value={"-1"}>Select State</MenuItem>
                {states.map((item) => (
                  <MenuItem key={item.name} value={item.name}>
                    {item.name}
                  </MenuItem>
                ))}
              </Dropdown>
              <FormHelperText error={!errors.state.valid} className={styles.helper}>
                {!errors.state.valid ? errors.state.message : " "}
              </FormHelperText>
            </Grid>
          </Grid>
          {/* City & Zip */}
          <Grid container item spacing={2} mt={1}>
            {/* City */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                City
              </Typography>
              <InputField
                id="city"
                type="text"
                placeholder="Enter city"
                variant="outlined"
                onChange={handleChange("city")}
                value={record.city}
                fullWidth
                error={!errors.city.valid}
                helperText={!errors.city.valid ? errors.city.message : " "}
              />
            </Grid>
            {/* Zip Code */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                Zip Code
              </Typography>
              <InputField
                id="zip_code"
                type="text"
                placeholder="Enter Zip Code"
                variant="outlined"
                onChange={handleChange("zip_code")}
                value={record.zip_code}
                fullWidth
                error={!errors.zip_code.valid}
                helperText={!errors.zip_code.valid ? errors.zip_code.message : " "}
              />
            </Grid>
          </Grid>
          {/* Address */}
          <Grid container item spacing={2} mt={1}>
            {/* Address Line 1 */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                Address Line 1
              </Typography>
              <InputField
                id="address_one"
                type="text"
                placeholder="Enter your address line 1"
                variant="outlined"
                onChange={handleChange("address_one")}
                value={record.address_one}
                fullWidth
                error={!errors.address_one.valid}
                helperText={!errors.address_one.valid ? errors.address_one.message : " "}
              />
            </Grid>
            {/* Address Line 2 */}
            <Grid item xs={12} sm={6}>
              <Typography className={styles.add_label}>
                Address Line 2
              </Typography>
              <InputField
                id="address_two"
                type="text"
                placeholder="Enter your address line 2"
                variant="outlined"
                onChange={handleChange("address_two")}
                value={record.address_two}
                fullWidth
              />
            </Grid>
          </Grid>
          {/* Default Checkbox */}
          <Grid container item mt={2}>
            <Grid item>
              <Checkbox isOn={record.is_default} onToggle={handleCheckBox} />
            </Grid>
            <Grid item>
              <Typography variant="h4" className={styles.btnText}>
                Make as default
              </Typography>
            </Grid>
          </Grid>
          {/* Submit Btn */}
          <Grid container justifyContent="flex-end" item className={styles.address_form_actions}>
            <Button
              onClick={() => router.push("/user/address")}
              className={`${styles.cancelBtn} ${styles.address_secondary_btn}`}>
              <Typography className={styles.address_button_text}>Cancel</Typography>
            </Button>
            <Button
              type="submit"
              onClick={() => handleAddAddress()}
              className={`${styles.saveAddressBtn} ${styles.address_primary_btn}`}>
              <Typography className={styles.address_button_text}>Save Address</Typography>
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default AddNewAddress
