import FormField from "@local/components/FormField"
import { useForgotPasswordController } from "@local/controllers/auth-controllers/forgot-password.controller"
import { FPValidator } from "@local/helpers/validators/forgotPassword"
import { useStyles } from "@local/styles/auth/commonStyles"
import LockResetIcon from "@mui/icons-material/LockReset"
import RefreshIcon from "@mui/icons-material/Refresh"
import { LoadingButton } from "@mui/lab"
import { Box, Button, Divider, Grid, Typography } from "@mui/material"
import { Formik } from "formik"
import React from "react"

function ForgotPassword() {
  const styles = useStyles()

  const { showLoader, sendEmail, navigateToLogin, isEmailSent, storedEmail } =
    useForgotPasswordController()

  return (
    <React.Fragment>
      <Grid container direction="row" justifyContent="flex-end" alignItems="center" mt={2}>
        <Grid item mr={2}>
          <span>Already a member?</span>
        </Grid>
        <Grid item mr={2}>
          <Button onClick={navigateToLogin} variant="outlined" secondary>
            Log In
          </Button>
        </Grid>
      </Grid>
      {!isEmailSent ? (
        <Box sx={styles.container}>
          <React.Fragment>
            <Typography align="left" variant="h3" sx={{ marginTop: "-210px" }}>
              Reset Your Password
            </Typography>
            <Typography sx={styles.topLabel} variant="subtitle">
              Enter Your Email to receive reset link
            </Typography>
            <Grid sx={styles.form} container spacing={2}>
              <Divider />
              <Formik
                validateOnMount
                initialValues={FPValidator.initialValues}
                validationSchema={FPValidator.validationSchema}
                onSubmit={sendEmail}>
                {(formik) => (
                  <React.Fragment>
                    <Grid item xs={12}>
                      <FormField
                        label={" Email ID"}
                        placeholder="Enter Your Email"
                        formik={formik}
                        name={"email"}
                        required
                        type={"email"}
                      />
                    </Grid>
                    <Grid sx={styles.buttonContainer} item xs={12}>
                      <LoadingButton
                        type="submit"
                        disabled={!formik.isValid || showLoader}
                        variant="contained"
                        sx={styles.submitBtn}
                        size="large"
                        onClick={formik.handleSubmit}
                        loading={showLoader}
                        loadingPosition="start"
                        startIcon={<LockResetIcon />}>
                        Send Email
                      </LoadingButton>
                    </Grid>
                  </React.Fragment>
                )}
              </Formik>
            </Grid>
          </React.Fragment>
        </Box>
      ) : (
        <Box sx={styles.container}>
          <Typography align="left" variant="h3" sx={{ marginTop: "-210px" }}>
            Email Sent Succussfully
          </Typography>
          <Typography sx={styles.topLabel} variant="subtitle">
            Please check your email to reset password, If not received please click below to resent
            the email.
          </Typography>
          <LoadingButton
            type="submit"
            disabled={showLoader}
            variant="contained"
            sx={styles.resendBtn}
            size="large"
            onClick={() => sendEmail(storedEmail)}
            loading={showLoader}
            loadingPosition="start"
            startIcon={<RefreshIcon />}>
            Re-send Email
          </LoadingButton>
        </Box>
      )}
    </React.Fragment>
  )
}

export default ForgotPassword
