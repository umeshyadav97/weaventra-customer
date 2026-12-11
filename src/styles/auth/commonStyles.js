import { useTheme } from "@mui/system"

export const useStyles = () => {
  const theme = useTheme()
  return {
    authCard: {
      width: "calc(100vw - 32px)",
      maxWidth: 540,
      boxSizing: "border-box",
      mx: "auto",
      p: { xs: 2.5, sm: 4 },
      border: "1px solid var(--color-border)",
      borderRadius: { xs: 3, sm: 4 },
      backgroundColor: "var(--color-surface)",
      boxShadow: "0 24px 64px rgba(32, 41, 35, 0.08)"
    },
    authHeading: {
      mt: 0.5,
      color: "var(--color-primary)",
      fontSize: { xs: "1.8rem", sm: "2.1rem" },
      fontWeight: 750,
      letterSpacing: "-0.04em",
      lineHeight: 1.2
    },
    authSubtitle: {
      mt: 1,
      color: "var(--color-text-secondary)",
      fontSize: ".98rem",
      lineHeight: 1.6
    },
    authEyebrow: {
      color: "var(--color-secondary)",
      fontSize: ".72rem",
      fontWeight: 700,
      letterSpacing: ".13em",
      textTransform: "uppercase"
    },
    authLabel: {
      display: "block",
      mb: 0.75,
      color: "var(--color-text-primary)",
      fontSize: ".88rem",
      fontWeight: 650
    },
    authInput: {
      width: "100%",
      "& .MuiOutlinedInput-root": {
        minHeight: 52,
        borderRadius: 2,
        backgroundColor: "var(--color-surface)",
        "& fieldset": { borderColor: "var(--color-border)" },
        "&:hover fieldset": { borderColor: "var(--color-text-muted)" },
        "&.Mui-focused fieldset": { borderColor: "var(--color-primary)", borderWidth: 1.5 }
      },
      "& .MuiFormHelperText-root": { mx: 0, mt: 0.75 }
    },
    authSubmit: {
      width: "100%",
      minHeight: 52,
      borderRadius: 2,
      fontSize: ".98rem",
      fontWeight: 700,
      boxShadow: "none",
      "&:hover": { boxShadow: "0 8px 20px rgba(18, 63, 50, 0.16)" }
    },
    authSwitch: {
      minWidth: "auto",
      px: 1.5,
      py: 0.8,
      borderRadius: 2,
      borderColor: "var(--color-border)",
      color: "var(--color-primary)",
      fontWeight: 650,
      whiteSpace: "nowrap",
      "&:hover": {
        borderColor: "var(--color-primary)",
        backgroundColor: "var(--color-primary-light)"
      }
    },
    container: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      maxWidth: "66%",
      margin: "auto",
      height: "100vh"
    },
    headerContainer: {
      position: "relative"
    },
    backIcon: {
      position: "absolute",
      left: "-23%",
      top: "23%",
      color: `rgba(0, 0, 0, 0.54)`,
      backgroundColor: `rgba(0, 0, 0, 0.14)`
    },
    form: {
      textAlign: "center"
    },
    formField: {
      width: "100%"
    },
    topLabel: {
      color: theme.palette.text.secondary,
      marginBottom: "20px",
      marginTop: "20px"
    },
    label: {
      marginTop: "2vh",
      color: "#444444",
      fontSize: "16px",
      fontStyle: "normal",
      fontWeight: " 600",
      lineHeight: " 24px",
      letterSpacing: "0.5px",
      textAlign: "left"
    },
    buttonContainer: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "2.6vh"
    },
    submitBtn: {
      padding: "16px 50px"
    },
    button: {
      fontWeight: 700,
      color: theme.palette.text.white,
      background: theme.palette.primary.main,
      height: "52px",
      width: "157px",
      marginTop: "30px"
    },
    forgotPassword: {
      marginLeft: "16px",
      "&:hover": {
        color: theme.palette.primary.main,
        cursor: "pointer"
      }
    },
    loader: {
      padding: "0px 15px 1px 16px",
      color: theme.palette.text.white
    },
    // Signup styles
    signupContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      margin: "auto",
      minHeight: "100vh",
      maxWidth: "66%",
      paddingBottom: "20px"
    },
    userimg: {
      height: "150px",
      width: "150px",
      borderRadius: "50%",
      marginLeft: "1rem"
    },
    fileUpload: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "left",
      marginTop: "-0.7rem",
      marginBottom: "1rem"
    },
    fileButton: {
      marginTop: "1rem",
      width: "150px",
      marginLeft: "2rem"
    },
    textbox: {
      textAlign: "left"
    },
    errorBox: {
      height: "16px"
    },
    errorText: {
      color: theme.palette.error.main,
      fontWeight: 400
    },
    resendBtn: {
      padding: "16px 50px",
      marginBottom: "20px"
    },
    imgBox: {
      display: "flex",
      alignItems: "center",
      flexDirection: "column"
    }
  }
}
