import * as React from "react"
import { Box, ButtonBase, Typography } from "@mui/material"
import { useRouter } from "next/router"
import { useIsLoggedIn } from "@local/hooks/state"

export default function PublicLayout({ children }) {
  const router = useRouter()
  const isLoggedIn = useIsLoggedIn()

  React.useEffect(() => {
    if (isLoggedIn && router.isReady) {
      const requestedPath = router.query.returnUrl
      const returnPath =
        typeof requestedPath === "string" && requestedPath.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : "/user/dashboard"
      router.replace(returnPath)
    }
  }, [isLoggedIn, router])

  const handleRouting = () => router.push("/")

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "var(--color-background)",
        color: "var(--color-text-primary)"
      }}>
      <Box
        sx={{
          width: "100%",
          boxSizing: "border-box",
          maxWidth: 1160,
          mx: "auto",
          px: { xs: 2, sm: 3 },
          pt: { xs: 3, sm: 4 }
        }}>
        <ButtonBase
          onClick={handleRouting}
          aria-label="Weaventra Market home"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1.25,
            borderRadius: 2,
            textAlign: "left"
          }}>
          <Box
            component="img"
            src="/images/brand/weaventra-mark.png"
            alt=""
            sx={{
              width: 42,
              height: 42,
              objectFit: "contain",
              flex: "0 0 auto"
            }}
          />
          <Box>
            <Typography sx={{ color: "var(--color-primary)", fontWeight: 750, fontSize: "1.1rem", lineHeight: 1.15 }}>
              Weaventra <Box component="span" sx={{ color: "var(--color-secondary)" }}>Market</Box>
            </Typography>
            <Typography sx={{ mt: 0.25, color: "var(--color-text-secondary)", fontSize: ".68rem", letterSpacing: ".12em", textTransform: "uppercase" }}>
              A marketplace for everyone
            </Typography>
          </Box>
        </ButtonBase>

        <Box component="main" sx={{ width: "100%", minWidth: 0, pt: { xs: 3, sm: 5 }, pb: 3 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
