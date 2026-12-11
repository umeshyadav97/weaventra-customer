import { Box, Button, Grid, Typography } from "@mui/material"
import { Formik, Form } from "formik"
import React from "react"
import { useStyles } from "@local/styles/auth/commonStyles"
import "react-phone-number-input/style.css"
import { LoadingButton } from "@mui/lab"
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
    <Box sx={styles.authCard}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 1.5, sm: 1 },
          mb: { xs: 3.5, sm: 4.5 }
        }}>
        <Typography sx={styles.authEyebrow}>Join the marketplace</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1 } }}>
          <Typography sx={{ color: "var(--color-text-secondary)", fontSize: ".84rem" }}>
            Already a member?
          </Typography>
          <Button onClick={navigateToLogin} variant="outlined" sx={styles.authSwitch}>
            Sign in
          </Button>
        </Box>
      </Box>

      <Typography component="h1" sx={styles.authHeading}>
        Create your account
      </Typography>
      <Typography sx={styles.authSubtitle}>
        A few details and you’ll be ready to discover more.
      </Typography>

      <Formik
        initialValues={SignUpValidator.initialValues}
        validationSchema={SignUpValidator.validationSchema}
        onSubmit={handleSignup}>
        {(formik) => (
          <Form onSubmit={formik.handleSubmit}>
          <Grid container spacing={1.5} sx={{ mt: 1.5, width: "100%", mx: 0 }}>
              <Grid item xs={12} sm={6}>
                <FormField
                  label="First name"
                  placeholder="Enter your first name"
                  formik={formik}
                  name="firstname"
                  required
                  type="text"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormField
                  label="Last name"
                  placeholder="Enter your last name"
                  formik={formik}
                  name="lastname"
                  required
                  type="text"
                />
              </Grid>
              <Grid item xs={12}>
                <FormField
                  label="Email address"
                  placeholder="you@example.com"
                  formik={formik}
                  name="email"
                  required
                  type="email"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormField
                  label="Password"
                  placeholder="Create password"
                  formik={formik}
                  name="password"
                  required
                  type={showPassword ? "text" : "password"}
                  showPassword={showPassword}
                  togglePasswordVisiblity={togglePasswordVisiblity}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormField
                  label="Confirm password"
                  placeholder="Confirm password"
                  formik={formik}
                  name="confirmpassword"
                  required
                  type={showConfirmPassword ? "text" : "password"}
                  showPassword={showConfirmPassword}
                  togglePasswordVisiblity={toggleConfirmPasswordVisiblity}
                />
              </Grid>
              <Grid item xs={12} sx={{ mt: 1 }}>
                <LoadingButton
                  type="submit"
                  disabled={!formik.isValid || showLoader}
                  variant="contained"
                  sx={styles.authSubmit}
                  size="large"
                  loading={showLoader}>
                  Create account
                </LoadingButton>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>

      <Typography
        sx={{
          mt: 3,
          pt: 2.5,
          borderTop: "1px solid var(--color-border)",
          color: "var(--color-text-muted)",
          fontSize: ".8rem",
          textAlign: "center"
        }}>
        Your Weaventra Market account, ready in minutes
      </Typography>
    </Box>
  )
}

export default SignUp
