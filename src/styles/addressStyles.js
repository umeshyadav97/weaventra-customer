import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  container: {
    padding: "20px 10px 0px 10px",
    color: theme.palette.text.main,
    maxWidth: "1480px",
    marginLeft: "auto",
    marginRight: "auto"
  },
  Link: {
    textTransform: "capitalize",
    fontWeight: 600,
    fontSize: "12px",
    cursor: "pointer",
    "&:hover": {
      color: theme.palette.text.pinktext
    }
  },
  header: {
    fontSize: "24px",
    fontFamily: "Inter SemiBold"
  },
  newAddressBtn: {
    width: "290px",
    [theme.breakpoints.down("sm")]: {
      width: "180px"
    }
  },
  infinite_scroll: {
    width: "100%"
  },
  sideHeader: {
    fontSize: "18px",
    fontFamily: "Inter SemiBold"
  },
  card: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    borderTop: `1px solid ${theme.palette.text.lightgrey}`,
    marginTop: "20px",
    paddingLeft: "10px",
    overflow: "hidden",
    [theme.breakpoints.down("lg")]: {
      gridTemplateColumns: "repeat(2, 1fr)"
    },
    [theme.breakpoints.down("sm")]: {
      gridTemplateColumns: "repeat(1, 1fr)"
    }
  },
  box: {
    marginTop: "25px",
    border: `2px solid ${theme.palette.text.lightgrey}`,
    padding: "20px",
    borderRadius: "8px",
    fontFamily: "Inter Regular",
    maxWidth: "100%"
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
    border: `2px solid ${theme.palette.text.main}`
  },
  btnText: {
    fontSize: "14px",
    fontFamily: "Inter SemiBold"
  },
  icon: {
    border: `1px solid ${theme.palette.text.lightgrey}`,
    borderRadius: "8px",
    backgroundColor: "var(--color-surface-muted)",
    cursor: "pointer",
    padding: "8px 8px 5px 8px"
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
    color: theme.palette.text.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.text.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.text.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  }
}))
