import { useTheme } from "@mui/system"

export const useStyles = () => {
  const theme = useTheme()

  return {
    imageContainer: {
      height: "100%",
      background: "var(--color-background)",
      backgroundSize: "cover"
    },
    image: {
      width: "100%",
      height: "100%",
      filter: "none",
      borderRadius: "var(--radius-lg)"
    },
    title: {
      color: theme.palette.text.main,
      display: "flex",
      justifyContent: "flex-start",
      paddingTop: "50px",
      cursor: "pointer",
      paddingLeft: "2rem",
      paddingRight: "2rem"
    },
    subtitle: {
      color: theme.palette.text.main,
      textAlign: "left",
      display: "flex",
      justifyContent: "flex-start",
      paddingTop: "6rem",
      paddingLeft: "2rem",
      paddingRight: "2rem"
    },
    tagline: {
      color: theme.palette.text.main,
      textAlign: "left",
      display: "flex",
      justifyContent: "center",
      paddingTop: "3rem",
      paddingLeft: "1.3rem",
      paddingRight: "1.3rem"
    },
    label: {
      fontFamily: "Inter Regular",
      fontSize: "16rem",
      lineHeight: 1.2
    }
  }
}
