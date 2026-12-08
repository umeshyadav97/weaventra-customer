import * as React from "react"
import Box from "@mui/material/Box"
import Grid from "@mui/material/Grid"
import { Typography, useMediaQuery } from "@mui/material"
import { useStyles } from "./publicLayoutStyles"
import { useRouter } from "next/router"
import { useIsLoggedIn } from "@local/hooks/state"
import gombleLogo from "@local/assets/images/icons/customer_logo.svg"
import Image from "next/image"

export default function PublicLayout({ children }) {
  const router = useRouter()
  const tabResolution = useMediaQuery("(max-width:768px")
  const hdTabResolution = useMediaQuery("(max-width:1200px)")
  const isLoggedIn = useIsLoggedIn()

  const styles = useStyles()

  React.useEffect(() => {
    if (isLoggedIn) {
      router.replace("/user/dashboard")
    }
  }, [isLoggedIn, router])

  const handleRouting = () => {
    router.push("/")
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid sx={{ flexWrap: "nowrap" }} container spacing={2}>
        {!tabResolution ? (
          <Grid item xs={6}>
            <Box sx={styles.imageContainer}>
              <Typography onClick={handleRouting} sx={styles.title} variant="h3">
                {process.env.NEXT_PUBLIC_APP_NAME}
              </Typography>
              <Typography sx={styles.subtitle} variant={hdTabResolution ? "heading1" : "h4"}>
                Innovative software tool to help fashion <br /> brands & manufacturers to produce
                faster.
              </Typography>

              <Grid
                item
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "70px"
                }}>
                <Image src={gombleLogo} loading="lazy" alt="logo" width={380} height={400} />
              </Grid>
            </Box>
          </Grid>
        ) : null}
        <Grid item xs={tabResolution ? 12 : 7}>
          {children}
        </Grid>
      </Grid>
    </Box>
  )
}
