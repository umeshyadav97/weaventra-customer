import React from "react"
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material"
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined"
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded"
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined"
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined"
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined"
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined"
import Image from "next/image"

const shoppingBenefits = [
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Fast & Reliable Delivery",
    detail: "Get your orders on time."
  },
  {
    icon: <SecurityOutlinedIcon />,
    title: "Secure Payments",
    detail: "Shop with confidence."
  },
  {
    icon: <Inventory2OutlinedIcon />,
    title: "Easy Returns",
    detail: "Hassle-free returns and refunds."
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Customer Support",
    detail: "We’re here to help you."
  }
]

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

const HeroSection = () => (
  <Box component="section" sx={{ width: "100%", mb: { xs: 4, md: 6 } }}>
    <Grid
      container
      alignItems="center"
      spacing={{ xs: 3, md: 1 }}
      sx={{
        minHeight: { md: 500 },
        px: { xs: 2, sm: 3, lg: 4 },
        py: { xs: 4, md: 3 },
        borderRadius: { xs: 3, md: 5 },
        background: "var(--color-background)",
        overflow: "hidden"
      }}>
      <Grid item xs={12} md={5} sx={{ position: "relative", zIndex: 1 }}>
        <Chip
          icon={<ShoppingCartOutlinedIcon />}
          label="Your Online Marketplace"
          sx={{
            mb: 2.5,
            px: 1,
            height: 42,
            bgcolor: "var(--color-warning-light)",
            color: "var(--color-secondary)",
            fontWeight: 700,
            "& .MuiChip-icon": { color: "inherit" }
          }}
        />
        <Typography
          component="h1"
          sx={{
            maxWidth: 620,
            color: "var(--color-primary)",
            fontSize: { xs: "2.55rem", sm: "3.35rem", lg: "3.8rem" },
            lineHeight: 1.08,
            fontWeight: 750,
            letterSpacing: "-.045em"
          }}>
          Personalize Your Shopping Experience
        </Typography>
        <Typography
          component="h2"
          sx={{
            maxWidth: 620,
            mt: 2,
            color: "var(--color-secondary)",
            fontSize: { xs: "1.45rem", md: "1.8rem" },
            lineHeight: 1.25,
            fontWeight: 700,
            letterSpacing: "-.02em"
          }}>
          Search, Discover &amp; Shop Your Favorite Products.
        </Typography>
        <Typography
          sx={{
            maxWidth: 570,
            mt: 2,
            color: "var(--color-text-secondary)",
            fontSize: { xs: "1rem", md: "1.08rem" },
            lineHeight: 1.7
          }}>
          Explore a wide range of quality products from trusted sellers, all in one place. Find what
          you love, discover something new, and enjoy a seamless shopping experience.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3.5 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<ShoppingCartOutlinedIcon />}
            onClick={() => scrollToSection("products")}
            sx={{ px: 3, py: 1.5, borderRadius: 3, bgcolor: "var(--color-primary)" }}>
            Shop Now
          </Button>
          <Button
            variant="outlined"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => scrollToSection("categories")}
            sx={{
              px: 3,
              py: 1.5,
              borderRadius: 3,
              color: "var(--color-primary)",
              borderColor: "#efd5c1",
              bgcolor: "var(--color-background)"
            }}>
            Explore Categories
          </Button>
        </Stack>
      </Grid>

      <Grid item xs={12} md={7}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: { xs: "1.35 / 1", md: "1.5 / 1" },
            minHeight: { xs: 260, sm: 340, md: 390 },
            overflow: "visible"
          }}>
          <Image
            src="/images/home/market-home-decor-cutout.webp"
            alt="Weaventra Market storefront displaying home décor and products"
            fill
            priority
            unoptimized
            sizes="(max-width: 900px) 100vw, 58vw"
            style={{ objectFit: "contain", objectPosition: "center" }}
          />
        </Box>
      </Grid>
    </Grid>

    <Box component="section" aria-labelledby="why-shop-heading" sx={{ mt: 2.5 }}>
      <Typography
        id="why-shop-heading"
        component="h2"
        sx={{
          mb: 1.5,
          color: "var(--color-primary)",
          fontWeight: 700,
          fontSize: { xs: "1.25rem", md: "1.5rem" }
        }}>
        Why Shop With Weaventra?
      </Typography>
      <Grid
        container
        spacing={1.5}
        sx={{
          p: { xs: 1.5, md: 2.5 },
          bgcolor: "var(--color-background)",
          border: "1px solid var(--color-border)",
          borderRadius: 4
        }}>
        {shoppingBenefits.map((benefit) => (
          <Grid item xs={12} sm={6} lg={3} key={benefit.title}>
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{ minHeight: 58, px: { xs: 0.5, md: 1 } }}>
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  flex: "0 0 44px",
                  width: 44,
                  height: 44,
                  bgcolor: "var(--color-warning-light)",
                  color: "var(--color-secondary)",
                  borderRadius: "50%"
                }}>
                {benefit.icon}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 650, fontSize: { xs: ".87rem", md: ".96rem" } }}>
                  {benefit.title}
                </Typography>
                <Typography sx={{ color: "var(--color-text-secondary)", fontSize: ".8rem" }}>
                  {benefit.detail}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
)

export default HeroSection
