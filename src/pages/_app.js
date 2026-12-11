import React from "react"
import "../styles/globals.css"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import GlobalStyles from "@mui/material/GlobalStyles"
import { useRouter } from "next/router"
import { Provider as ReduxProvider } from "react-redux"
import PublicLayout from "@local/layouts/publicLayout"
import PrivateLayout from "@local/layouts/privateLayout"
import { defaultTheme, designTokens } from "@local/themes/defaultTheme"
import { CookiesProvider } from "react-cookie"
import CommonLayout from "@local/layouts/commonLayout"
import { store } from "@local/redux/store"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "@local/themes/index.scss"

const currentTheme = createTheme(defaultTheme)

function MyApp({ Component, pageProps }) {
  const path = useRouter()
  const isPublic = path.pathname.includes("/auth/")
  const isProductDetails = path.pathname === "/user/productDetails/[id]"
  const isPrivate = path.pathname.includes("/user/") && !isProductDetails

  const Wrapper = isPublic ? PublicLayout : isPrivate ? PrivateLayout : CommonLayout

  return (
    <CookiesProvider>
      <ReduxProvider store={store}>
        <ThemeProvider theme={currentTheme}>
          <GlobalStyles styles={{ ":root": designTokens }} />
          <CssBaseline />
          <Wrapper>
            <Component {...pageProps} />
          </Wrapper>
          <ToastContainer />
        </ThemeProvider>
      </ReduxProvider>
    </CookiesProvider>
  )
}

export default MyApp
