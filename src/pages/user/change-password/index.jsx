import PasswordField from "@local/components/PasswordField"
import usePasswordController from "@local/controllers/privateControllers/password.controller"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useStyles } from "@local/styles/passwordStyles"
import { Breadcrumbs, Button, Grid, Typography } from "@mui/material"
import { useRouter } from "next/router"
import React from "react"

const ChangePassword = () => {
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const { record, errors, handleChange, handleChangePassword } = usePasswordController()
  const router = useRouter()
  const styles = useStyles()

  const navigate = (route) => {
    router.push(route)
  }

  return (
    <React.Fragment>
      {!isLoggedIn ? () => navigate("/auth/login") : null}
      <Grid className={styles.container}>
        <Breadcrumbs aria-label="breadcrumb">
          <Grid item onClick={() => navigate("/user/dashboard")}>
            <Typography className={styles.Link}>Home</Typography>
          </Grid>
          <Grid item>
            <Typography className={styles.Link}>Change Password</Typography>
          </Grid>
        </Breadcrumbs>
        {/* Heading */}
        <Grid container item>
          <Grid item xs={12} sm={10} md={7} lg={5} className={styles.header_border}>
            <Typography className={styles.header}>Change Password</Typography>
          </Grid>
        </Grid>
        <Grid container direction="column" className={styles.form_container}>
          {/* Current Password */}
          <Grid item sm={12}>
            <Typography className={styles.label}>Current Password</Typography>
            <PasswordField
              id="first_name"
              placeholder="Enter Current Password"
              variant="outlined"
              onChange={handleChange("current_password")}
              value={record?.current_password}
              fullWidth
              error={!errors.current_password.valid}
              helperText={!errors?.current_password.valid ? errors.current_password.message : " "}
            />
          </Grid>
          {/* New Password */}
          <Grid item>
            <Typography className={styles.label}>New Password</Typography>
            <PasswordField
              id="first_name"
              placeholder="Enter New Password"
              variant="outlined"
              onChange={handleChange("new_password")}
              value={record?.new_password}
              fullWidth
              error={!errors?.new_password.valid}
              helperText={!errors.new_password.valid ? errors.new_password.message : " "}
            />
          </Grid>
          {/* Confirm Password */}
          <Grid item>
            <Typography className={styles.label}>Confirm Password</Typography>
            <PasswordField
              id="password"
              placeholder="Enter Confirm Password"
              variant="outlined"
              onChange={handleChange("confirm_password")}
              value={record.confirm_password}
              fullWidth
              error={!errors.confirm_password.valid}
              helperText={!errors.confirm_password.valid ? errors.confirm_password.message : " "}
            />
          </Grid>
          {/* Submit Button */}
          <Grid item>
            <Button
              type="submit"
              onClick={handleChangePassword}
              className={`${styles.submitBtn} ${styles.outline_btn}`}>
              <Typography variant="h4" className={styles.btnText}>
                Save
              </Typography>
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default ChangePassword
