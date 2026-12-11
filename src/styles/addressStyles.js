import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  container: {
    padding: "38px 28px 64px",
    color: "#173f35",
    maxWidth: "1480px",
    marginLeft: "auto",
    marginRight: "auto",
    [theme.breakpoints.down("sm")]: { padding: "24px 16px 40px" }
  },
  Link: {
    textTransform: "capitalize",
    fontWeight: 600,
    fontSize: "13px",
    cursor: "pointer",
    "&:hover": {
      color: "#bd4e2c"
    }
  },
  header: {
    fontSize: "30px",
    lineHeight: 1.2,
    fontFamily: "Inter SemiBold",
    color: "#173f35",
    marginTop: "14px",
    [theme.breakpoints.down("sm")]: { fontSize: "25px" }
  },
  pageHeader: {
    width: "100%",
    marginTop: "18px",
    paddingBottom: "24px",
    borderBottom: "1px solid #e8dfd2",
    [theme.breakpoints.down("sm")]: {
      gap: "18px",
      alignItems: "flex-start",
      paddingBottom: "20px"
    }
  },
  subheading: {
    marginTop: "8px",
    color: "#718078",
    fontSize: "14px",
    lineHeight: 1.5
  },
  newAddressBtn: {
    width: "auto",
    [theme.breakpoints.down("sm")]: {
      width: "100%"
    }
  },
  infinite_scroll: {
    width: "100%"
  },
  sideHeader: {
    fontSize: "18px",
    fontFamily: "Inter SemiBold"
  },
  newAddressText: {
    fontSize: "14px",
    fontFamily: "Inter SemiBold",
    textTransform: "none"
  },
  card: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "26px",
    padding: "26px 0 0",
    overflow: "visible",
    [theme.breakpoints.down("lg")]: {
      gridTemplateColumns: "repeat(2, 1fr)"
    },
    [theme.breakpoints.down("sm")]: {
      gridTemplateColumns: "repeat(1, 1fr)"
    }
  },
  box: {
    margin: "0 !important",
    border: "1px solid #e8dfd2",
    padding: "24px",
    borderRadius: "18px",
    fontFamily: "Inter Regular",
    maxWidth: "100%",
    minHeight: "260px",
    backgroundColor: "#fffdfa",
    boxShadow: "0 8px 28px rgba(40, 51, 43, 0.045)",
    transition: "transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 14px 34px rgba(40, 51, 43, 0.09)"
    },
    "& > .MuiGrid-item": {
      color: "#5c6b65",
      fontSize: "15px",
      lineHeight: 1.55
    }
  },
  defaultBox: {
    border: "1px solid #2a7257",
    background: "linear-gradient(145deg, #f4faf5 0%, #fffdfa 75%)",
    boxShadow: "0 10px 30px rgba(29, 92, 67, 0.09)"
  },
  addressName: {
    color: "#173f35",
    fontSize: "18px",
    fontFamily: "Inter SemiBold"
  },
  defaultBadge: {
    display: "inline-flex",
    alignItems: "center",
    marginTop: "5px",
    padding: "5px 10px",
    borderRadius: "999px",
    backgroundColor: "#e5f2e9",
    color: "#256448",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.04em",
    textTransform: "uppercase"
  },
  addressDetails: {
    display: "grid",
    gap: "7px",
    marginTop: "16px"
  },
  action_buttons: {
    marginBottom: "0px",
    [theme.breakpoints.down("sm")]: {
      marginBottom: "10px"
    }
  },
  btn: {
    width: "100px",
    minWidth: "100px",
    height: "40px",
    minHeight: "40px",
    border: "1px solid #bd4e2c",
    color: "#a74325",
    borderRadius: "10px",
    textTransform: "none",
    "&:hover": { backgroundColor: "#fbf0e6", borderColor: "#a74325" }
  },
  btnText: {
    fontSize: "14px",
    fontFamily: "Inter SemiBold"
  },
  icon: {
    border: "1px solid #e8dfd2",
    borderRadius: "10px",
    backgroundColor: "#f7f3eb",
    cursor: "pointer",
    padding: "9px !important",
    width: "40px",
    height: "40px",
    color: "#173f35",
    transition: "background-color 160ms ease, transform 160ms ease",
    "&:hover": { backgroundColor: "#e8f0e9", transform: "translateY(-1px)" },
    "& img": { width: "18px", height: "18px" },
    "&:focus-visible": { outline: "2px solid #bd4e2c", outlineOffset: "2px" }
  },
  deleteIcon: {
    "&:hover": { backgroundColor: "#f8e9e3" }
  },
  image: {
    height: "347px",
    marginTop: "45px"
  },
  outline_btn: {
    color: theme.palette.secondary.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.secondary.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  },
  outline_sec_btn: {
    color: "#173f35",
    background: "#fffdfa",
    border: "1px solid #d8e2da",
    borderRadius: "12px",
    minWidth: "186px",
    minHeight: "48px",
    padding: "0 20px",
    textTransform: "none",
    fontWeight: 700,
    "&:hover": {
      backgroundColor: "#173f35",
      color: "#fffdfa",
      boxShadow: "0 8px 18px rgba(23, 63, 53, 0.16)"
    }
  }
}))
