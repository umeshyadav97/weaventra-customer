import { useTheme } from "@mui/system"

export const useStyles = () => {
  const theme = useTheme()
  return {
    filter_section: {
      borderBottomLeftRadius: "14px",
      borderBottomRightRadius: "14px",
      backgroundColor: theme.palette.text.white,
      padding: "15px 15px 0px 15px",
      marginBottom: "20px"
    },
    stepCtr: {
      padding: "5px"
    },
    activeStepCtr: {
      padding: "5px",
      borderRadius: "4px",
      background: theme.palette.text.lightgrey
    },
    activeStepText: {
      fontFamily: "Inter SemiBold",
      fontize: "16px",
      cursor: "pointer",
      color: theme.palette.text.grey
    },
    stepText: {
      fontFamily: "Inter Medium",
      fontize: "24px",
      cursor: "pointer",
      color: theme.palette.text.muted,
      textAlign: "end"
    },
    filter_button: {
      width: "102px",
      height: "35px",
      border: `1px solid ${theme.palette.text.muted}`,
      boxSizing: "border-box",
      borderRadius: "8px"
    },
    FilterGrid: {
      justifyContent: "flex-end",
      [theme.breakpoints.down("sm")]: {
        justifyContent: "flex-start",
        marginTop: "8px"
      }
    },
    CategoryGrid: {
      justifyContent: "center",
      alignItem: "center !important",
      [theme.breakpoints.down("sm")]: {
        justifyContent: "flex-start"
      }
    },
    clear: {
      fontSize: "14px",
      fontWeight: 600,
      color: theme.palette.text.pinktext,
      cursor: "pointer",
      whiteSpace: "nowrap"
    },
    PriceGrid: {
      padding: "8px",
      width: 200,
      border: `1px solid ${theme.palette.text.muted}`,
      borderRadius: "4px"
    },
    PricePaper: {
      border: `1px solid ${theme.palette.text.muted}`,
      borderRadius: "8px",
      width: 300,
      position: "absolute",
      zIndex: 1,
      padding: "18px",
      marginTop: "10px",
      boxShadow: "0 6px 14px 0 rgba(149,157,171,0.4)",
      backgroundColor: theme.palette.text.white
    }
  }
}
