import MenuIcon from "@mui/icons-material/Menu"
import { Badge, Button, Grid, ListItemIcon, Menu, MenuItem } from "@mui/material"
import Box from "@mui/material/Box"
import CssBaseline from "@mui/material/CssBaseline"
import Divider from "@mui/material/Divider"
import Drawer from "@mui/material/Drawer"
import IconButton from "@mui/material/IconButton"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemText from "@mui/material/ListItemText"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import PropTypes from "prop-types"
import * as React from "react"
import { useTheme } from "@mui/system"
import { DashboardMenus, LoginMenu } from "@local/constants/dashboardMenu"
import { useRouter } from "next/router"
import Image from "next/image"
import StorageManager from "@local/storage/StorageManager"
import { IS_DEMO_LOGIN, IS_LOGGED } from "@local/storage/StorageKeys"
import CartUpdated from "@local/assets/images/icons/CartUpdated.svg"
import accountIcon from "@local/assets/images/icons/my-account.svg"
import WishListUpdated from "@local/assets/images/icons/WishListUpdated2.svg"
import Notification from "@local/assets/images/icons/NotificationUpdated.svg"
import ErrorModal from "../Modal/ErrorModal"
import { useLogoutModel } from "@local/layouts/privateLayout.model"
import { Loader } from "@local/redux/dispatcher/Loader"
import { UserState } from "@local/redux/dispatcher/UserState"
import { useSelector } from "react-redux"
import useWishlistController from "@local/controllers/privateControllers/wishlist.controller"

const drawerWidth = 240

function PrimaryHeader(props) {
  const theme = useTheme()
  const router = useRouter()
  const { window: drawerWindow } = props
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const isLoggedIn = StorageManager.get(IS_LOGGED)
  const [showLogout, setShowLogout] = React.useState(false)
  const model = useLogoutModel()
  const [anchorEl, setAnchorEl] = React.useState(null)
  const [passwordFlag, setPasswordFlag] = React.useState(false)
  const [guestCartCount, setGuestCartCount] = React.useState(0)
  const { wishlist_count } = useSelector((state) => state?.app)
  const cartCount = useSelector((state) => state?.app?.cart_count)
  const wishListController = useWishlistController()

  React.useEffect(() => {
    const browserWindow = globalThis.window
    if (!browserWindow) return

    const syncGuestCartCount = () => {
      try {
        const storedItems = JSON.parse(localStorage.getItem("weaventra_market_cart") || "[]")
        const itemCount = Array.isArray(storedItems)
          ? storedItems.reduce((count, item) => count + (Number(item.quantity) || 0), 0)
          : 0

        setGuestCartCount(itemCount)
        if (!isLoggedIn && itemCount > 0 && itemCount !== Number(cartCount)) {
          UserState.cart_count(itemCount)
        }
      } catch (error) {
        console.error("Failed to restore guest cart count:", error)
      }
    }

    syncGuestCartCount()
    browserWindow.addEventListener("weaventra:guest-cart-updated", syncGuestCartCount)
    browserWindow.addEventListener("storage", syncGuestCartCount)
    return () => {
      browserWindow.removeEventListener("weaventra:guest-cart-updated", syncGuestCartCount)
      browserWindow.removeEventListener("storage", syncGuestCartCount)
    }
  }, [isLoggedIn, cartCount])

  const handleLogout = async () => {
    Loader.show()
    await model.logout()
    Loader.hide()
    router.replace("/auth/login")
  }

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState)
  }

  const navigate = (route) => {
    router.push(route)
  }

  const handleMenu = (title, route) => {
    if (title === "Logout") {
      setShowLogout(true)
    } else {
      navigate(route)
      handleClose()
    }
  }

  React.useEffect(() => {
    let isSocialLogged = localStorage.getItem("social_signup")
    if (isSocialLogged === "false") {
      setPasswordFlag(true)
    }
    if (isLoggedIn && !StorageManager.get(IS_DEMO_LOGIN)) {
      wishListController?.fetchWishlistProduct()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        {props.title}
      </Typography>
      <Divider />
      {isLoggedIn ? (
        <List>
          {DashboardMenus.map((item) => {
            return (
              <ListItemButton key={item.alias} onClick={() => handleMenu(item.title, item.route)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText>
                  <Typography>{item.title}</Typography>
                </ListItemText>
              </ListItemButton>
            )
          })}
        </List>
      ) : (
        <List>
          {LoginMenu.map((item) => {
            return (
              <ListItemButton key={item.alias} onClick={() => handleMenu(item.title, item.route)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText>
                  <Typography>{item.title}</Typography>
                </ListItemText>
              </ListItemButton>
            )
          })}
        </List>
      )}
    </Box>
  )

  const container = drawerWindow !== undefined ? () => drawerWindow().document.body : undefined

  return (
    <Grid container sx={{ display: "flex" }}>
      <CssBaseline />
      <Grid
        container
        xs={12}
        style={{
          borderBottom: "2px solid",
          borderBottomColor: theme.palette.text.lightgrey
        }}>
        <Grid container xs={7} sm={5} component="nav">
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: "none" } }}>
              <MenuIcon />
            </IconButton>
            <Box
              onClick={() => navigate("/")}
              role="link"
              tabIndex={0}
              aria-label={`${props.title} home`}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexGrow: 1,
                cursor: "pointer",
                minWidth: 0
              }}>
              <Box
                component="img"
                src="/images/brand/weaventra-mark.png"
                alt=""
                sx={{
                  width: { xs: 32, sm: 38 },
                  height: { xs: 32, sm: 38 },
                  objectFit: "contain",
                  flex: "0 0 auto"
                }}
              />
              <Typography
                variant="heading1"
                component="span"
                color={theme.palette.primary.main}
                sx={{
                  display: { md: "block" },
                  cursor: "pointer",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  fontSize: { xs: ".95rem", sm: "1.25rem" }
                }}>
                {props.title}
              </Typography>
            </Box>
          </Toolbar>
        </Grid>
        <Grid item xs={5} sm={7} sx={{ pr: 2, display: "flex", alignItems: "center" }}>
          <Grid container direction="row-reverse" alignItems="center">
            {isLoggedIn ? (
              <React.Fragment>
                <Grid container justifyContent="flex-end" spacing={1}>
                  <Grid item>
                    <Grid container spacing={2}>
                      <Grid item>
                        <div
                          style={{ position: "relative", cursor: "pointer" }}
                          onClick={() => navigate("/user/notification")}>
                          <div
                            style={{
                              height: "18px",
                              width: "18px",
                              border: "1px solid #FFFFFF",
                              backgroundColor: "var(--color-primary)",
                              textAlign: "center",
                              marginLeft: "12px",
                              position: "absolute",
                              borderRadius: "50%",
                              color: "#FFFFFF",
                              fontFamily: "Inter",
                              fontSize: "8px",
                              fonteeight: 600,
                              letterSpacing: 0,
                              lineHeight: "10px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              top: "-6px"
                            }}>
                            {0}
                          </div>
                          <Image
                            src={Notification}
                            style={{
                              height: "24px",
                              width: "24px",
                              cursor: "pointer"
                            }}
                            alt="notify icon"
                          />
                        </div>
                      </Grid>
                      <Grid item>
                        <Image
                          src={WishListUpdated}
                          style={{
                            height: "23.5px",
                            width: "18px",
                            cursor: "pointer"
                          }}
                          alt="wishlist icon"
                          onClick={() => navigate("/user/wishlist")}
                        />
                        {wishlist_count > 0 ? (
                          <span
                            style={{
                              height: "18px",
                              width: "18px",
                              border: "1px solid #FFFFFF",
                              backgroundColor: "var(--color-primary)",
                              textAlign: "center",
                              marginLeft: "12px",
                              position: "absolute",
                              borderRadius: "50%",
                              color: "#FFFFFF",
                              fontFamily: "Inter",
                              fontSize: "8px",
                              fonteeight: 600,
                              letterSpacing: 0,
                              lineHeight: "10px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              top: "10px"
                            }}
                            id="lblWishlistCount">
                            <span>{wishlist_count}</span>
                          </span>
                        ) : null}
                      </Grid>
                      <Grid item>
                        <Image
                          src={CartUpdated}
                          style={{
                            height: "24.2px",
                            width: "24.2px",

                            cursor: "pointer"
                          }}
                          alt="cart icon"
                          onClick={() => navigate("/user/cart")}
                        />
                        {cartCount > 0 ? (
                          <span
                            style={{
                              height: "18px",
                              width: "18px",
                              border: "1px solid #FFFFFF",
                              backgroundColor: "var(--color-primary)",
                              textAlign: "center",
                              marginLeft: "12px",
                              position: "absolute",
                              borderRadius: "50%",
                              color: "#FFFFFF",
                              fontFamily: "Inter",
                              fontSize: "8px",
                              fonteeight: 600,
                              letterSpacing: 0,
                              lineHeight: "10px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              top: "10px"
                            }}
                            id="lblCartCount">
                            <span>{cartCount}</span>
                          </span>
                        ) : null}
                      </Grid>
                      <Grid
                        item
                        sx={{
                          [theme.breakpoints.down("md")]: {
                            display: "none"
                          }
                        }}>
                        <Image
                          src={accountIcon}
                          onClick={handleClick}
                          style={{
                            height: "24px",
                            width: "21px",
                            cursor: "pointer"
                          }}
                          alt="account icon"
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </React.Fragment>
            ) : (
              <React.Fragment>
                <Grid
                  item
                  container
                  direction="row"
                  alignItems="center"
                  sx={{ mr: 2 }}
                  spacing={1}
                  justifyContent="flex-end">
                  {guestCartCount > 0 && (
                    <Grid item>
                      <IconButton
                        aria-label={`Go to cart, ${guestCartCount} items. Sign in required.`}
                        onClick={() => navigate("/auth/login?returnUrl=%2Fuser%2Fcart")}
                        size="large">
                        <Badge badgeContent={guestCartCount} color="primary">
                          <Image src={CartUpdated} width={24} height={24} alt="" />
                        </Badge>
                      </IconButton>
                    </Grid>
                  )}
                  <Grid item sx={{ display: { xs: "none", md: "block" } }}>
                    <Button
                      variant="text"
                      onClick={() => navigate("/auth/login")}
                      sx={{ color: "var(--color-text-primary)", px: 1.5 }}>
                      Sign In
                    </Button>
                  </Grid>
                  <Grid item sx={{ display: { xs: "none", md: "block" } }}>
                    <Typography variant="p1" sx={{ color: "var(--color-border)" }}>
                      |
                    </Typography>
                  </Grid>
                  <Grid item sx={{ display: { xs: "none", md: "block" } }}>
                    <Button
                      variant="contained"
                      onClick={() => navigate("/auth/signup")}
                      sx={{ px: 2.25, py: 1, borderRadius: 2.5 }}>
                      Sign Up
                    </Button>
                  </Grid>
                </Grid>
              </React.Fragment>
            )}
            {isLoggedIn ? (
              <Menu
                id="account-menu"
                anchorEl={anchorEl}
                keepMounted
                autoFocus={false}
                disableAutoFocusItem={true}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                getContentAnchorEl={null}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                style={{ marginTop: "4px" }}>
                <MenuItem
                  onClick={() => {
                    handleMenu("orders", "/user/orders")
                  }}>
                  My Orders
                </MenuItem>
                {/* <MenuItem
                  onClick={() => {
                    handleMenu("profile", "/user/edit-profile")
                  }}>
                  Edit Profile
                </MenuItem> */}
                {/* {passwordFlag ? (
                  <MenuItem
                    onClick={() => {
                      handleMenu("set-password", "/user/change-password")
                    }}>
                    Change Password
                  </MenuItem>
                ) : null} */}
                <MenuItem
                  onClick={() => {
                    handleMenu("address", "/user/address")
                  }}>
                  Saved Address
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setShowLogout(true)
                  }}>
                  Logout
                </MenuItem>
              </Menu>
            ) : (
              <Menu
                id="account-menu"
                anchorEl={anchorEl}
                keepMounted
                autoFocus={false}
                disableAutoFocusItem={true}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                getContentAnchorEl={null}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                style={{ marginTop: "4px" }}>
                <MenuItem
                  onClick={() => {
                    handleMenu("orders", "/auth/login")
                  }}>
                  Sign in
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleMenu("profile", "/auth/signup")
                  }}>
                  Sign Up
                </MenuItem>
              </Menu>
            )}
            <ErrorModal
              isearning={true}
              open={showLogout}
              title="Logout"
              description="Are you sure you want to logout?"
              handleClose={() => setShowLogout(false)}
              handleSubmit={handleLogout}
            />
          </Grid>
        </Grid>
      </Grid>
      <Box component="nav">
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth
            }
          }}>
          {drawer}
        </Drawer>
      </Box>
    </Grid>
  )
}

PrimaryHeader.propTypes = {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window: PropTypes.func
}

export default PrimaryHeader
