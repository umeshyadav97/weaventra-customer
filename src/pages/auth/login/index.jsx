import useLoginController from "@local/controllers/auth-controllers/login.controller"
import { LoginValidator } from "@local/helpers/validators/login"
import { Visibility, VisibilityOff } from "@mui/icons-material"
import { LoadingButton } from "@mui/lab"
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  TextField,
  Typography
} from "@mui/material"
import { Formik } from "formik"
import { useRouter } from "next/router"
import React from "react"
import { useStyles } from "@local/styles/auth/commonStyles"

const Login = () => {
  const { showPassword, showLoader, togglePasswordVisibility, userLogin } = useLoginController()

  const styles = useStyles()

  const navigate = useRouter()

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
        <Typography sx={styles.authEyebrow}>Your account</Typography>
        {/* Temporarily hidden while the local demo login is in use. Sign-up remains unchanged.
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1 } }}>
          <Typography sx={{ color: "var(--color-text-secondary)", fontSize: ".84rem" }}>
            New here?
          </Typography>
          <Button onClick={navigateToSignUp} variant="outlined" sx={styles.authSwitch}>
            Create account
          </Button>
        </Box>
        */}
      </Box>

      <Typography component="h1" sx={styles.authHeading}>
        Welcome back
      </Typography>
      <Typography sx={styles.authSubtitle}>
        Sign in to continue to your Weaventra Market account.
      </Typography>
      <Formik
        validateOnMount
        initialValues={LoginValidator.initialValues}
        validationSchema={LoginValidator.validationSchema}
        onSubmit={userLogin}>
        {({ isValid, handleSubmit, values, handleChange, handleBlur, touched, errors }) => (
          <Grid container spacing={2.5} sx={{ mt: 2, width: "100%", mx: 0 }}>
            <Grid item xs={12}>
              <InputLabel sx={styles.authLabel} htmlFor="email">
                Email address
              </InputLabel>
              <TextField
                size="small"
                sx={styles.authInput}
                placeholder="demo@weaventra.com"
                id="email"
                name="email"
                inputProps={{ style: { fontSize: 15, padding: 15 } }}
                value={values.email}
                variant="outlined"
                onChange={handleChange}
                onBlur={handleBlur}
                helperText={touched.email ? errors.email : "Demo login email: demo@weaventra.com"}
                error={touched.email && Boolean(errors.email)}
                type="email"
                fullWidth
                margin="none"
              />
            </Grid>

            <Grid item xs={12}>
              <InputLabel sx={styles.authLabel} htmlFor="password">
                Password
              </InputLabel>
              <TextField
                size="small"
                sx={styles.authInput}
                placeholder="demo@1234"
                id="password"
                name="password"
                value={values.password}
                inputProps={{ style: { fontSize: 15, padding: 15 } }}
                variant="outlined"
                onBlur={handleBlur}
                helperText={touched.password ? errors.password : "Demo password: demo@1234"}
                error={touched.password && Boolean(errors.password)}
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={togglePasswordVisibility}>
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                fullWidth
                margin="none"
              />
            </Grid>

            <Grid item xs={12} sx={{ display: "flex", justifyContent: "flex-end", mt: -1 }}>
              <Button
                onClick={() => navigate.push("/auth/forgot-password")}
                variant="text"
                sx={{ color: "var(--color-secondary)", fontSize: ".88rem", fontWeight: 650 }}>
                Forgot password?
              </Button>
            </Grid>

            <Grid item xs={12} sx={{ mt: -1 }}>
              <LoadingButton
                type="submit"
                disabled={!isValid || showLoader}
                variant="contained"
                sx={styles.authSubmit}
                size="large"
                onClick={handleSubmit}
                loading={showLoader}>
                Sign in
              </LoadingButton>
            </Grid>
          </Grid>
        )}
      </Formik>

      <Typography
        sx={{
          mt: 3.5,
          pt: 2.5,
          borderTop: "1px solid var(--color-border)",
          color: "var(--color-text-muted)",
          fontSize: ".8rem",
          textAlign: "center"
        }}>
        Secure access to your Weaventra Market account
      </Typography>
    </Box>
  )
}

export default Login

export async function getServerSideProps() {
  return {
    props: {}
  }
}
