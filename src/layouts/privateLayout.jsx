import { useIsLoggedIn } from "@local/hooks/state"
import { Box } from "@mui/material"
import { styled } from "@mui/material/styles"
import { useRouter } from "next/router"
import * as React from "react"
import { usePrivateLayoutController } from "./privateLayout.controller"
import PrimaryHeader from "@local/components/primaryHeader"
import Footer from "@local/components/Footer/Footer"

const drawerWidth = 270

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    paddingBottom: "2.5rem",
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      }),
      marginLeft: 0
    })
  })
)

export default function PrivateLayout({ children }) {
  const router = useRouter()
  const isLoggedIn = useIsLoggedIn()
  // eslint-disable-next-line no-unused-vars
  const { handleLogout } = usePrivateLayoutController(children)

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  React.useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/auth/login", "/auth/login")
    }
  }, [isLoggedIn, router])

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", height: "110vh" }}>
      <PrimaryHeader title="Weaventra Seller" />
      <Main open={true}>{children}</Main>
      <Footer />
    </Box>
  )
}
