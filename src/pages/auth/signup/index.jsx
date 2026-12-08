import { Box, Button, Grid, Typography } from "@mui/material"
import { Formik, Form } from "formik"
import React from "react"
import { useStyles } from "@local/styles/auth/commonStyles"
import "react-phone-number-input/style.css"
import { LoadingButton } from "@mui/lab"
import LockOpenIcon from "@mui/icons-material/LockOpen"
import FormField from "@local/components/FormField"
import { SignUpValidator } from "@local/helpers/validators/signup"
import { useSignupController } from "@local/controllers/auth-controllers/signup.controller"

const SignUp = () => {
  const styles = useStyles()
  const {
    showPassword,
    showLoader,
    togglePasswordVisiblity,
    handleSignup,
    navigateToLogin,
    toggleConfirmPasswordVisiblity,
    showConfirmPassword
  } = useSignupController()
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
      <Box sx={styles.signupContainer}>
        <Grid item xs={12} sx={styles.textbox}>
          <Typography align="left" variant="h3" mt={2}>
            Sign Up
          </Typography>
        </Grid>
        <Formik
          initialValues={SignUpValidator.initialValues}
          validationSchema={SignUpValidator.validationSchema}
          onSubmit={handleSignup}>
          {(formik) => {
            return (
              <Form onSubmit={formik.handleSubmit}>
                <Grid sx={styles.form} container spacing={2}>
                  <Grid item xs={6} sx={styles.textbox}>
                    <FormField
                      label={"Firstname"}
                      placeholder="Enter Your Firstname"
                      formik={formik}
                      name={"firstname"}
                      required
                      type={"text"}
                    />
                  </Grid>
                  <Grid item xs={6} sx={styles.textbox}>
                    <FormField
                      label={"Lastname"}
                      placeholder="Enter Your Firstname"
                      formik={formik}
                      name={"lastname"}
                      required
                      type={"text"}
                    />
                  </Grid>
                  <Grid item xs={12} sx={styles.textbox}>
                    <FormField
                      label={"Email ID"}
                      placeholder="Enter Your Email"
                      formik={formik}
                      name={"email"}
                      required
                      type={"email"}
                    />
                  </Grid>
                  <Grid item xs={6} sx={styles.textbox}>
                    <FormField
                      label={"Password"}
                      placeholder="Enter Your Password"
                      formik={formik}
                      name={"password"}
                      required
                      type={showPassword ? "text" : "password"}
                      showPassword={showPassword}
                      togglePasswordVisiblity={togglePasswordVisiblity}
                    />
                  </Grid>
                  <Grid item xs={6} sx={styles.textbox}>
                    <FormField
                      label={"Confirm Password"}
                      placeholder="Confirm Password"
                      formik={formik}
                      name={"confirmpassword"}
                      required
                      type={showConfirmPassword ? "text" : "password"}
                      showPassword={showConfirmPassword}
                      togglePasswordVisiblity={toggleConfirmPasswordVisiblity}
                    />
                  </Grid>
                  <Grid sx={styles.buttonContainer} item xs={12}>
                    <LoadingButton
                      type="submit"
                      disabled={!formik.isValid || showLoader}
                      variant="contained"
                      sx={styles.submitBtn}
                      size="large"
                      loading={showLoader}
                      loadingPosition="start"
                      startIcon={<LockOpenIcon />}>
                      Sign Up
                    </LoadingButton>
                  </Grid>
                </Grid>
              </Form>
            )
          }}
        </Formik>
      </Box>
    </React.Fragment>
  )
}

export default SignUp
