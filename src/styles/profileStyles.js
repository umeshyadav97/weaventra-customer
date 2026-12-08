import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  container: {
    padding: "20px 10px 30px 10px"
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
    fontFamily: "Inter SemiBold",
    fontSize: "24px",
    color: theme.palette.text.main
  },
  mobile_profile_container: {
    display: "none",
    [theme.breakpoints.down("sm")]: {
      display: "grid",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px 0px"
    }
  },
  image_container: {
    position: "relative",
    border: `2px solid #dfe7f5`,
    height: "182px",
    width: "182px",
    borderRadius: "50%",
    marginBottom: "20px"
  },
  image_loader: {
    position: "absolute",
    top: "40%",
    left: "38%"
  },
  top_right: {
    position: "absolute",
    top: "15px",
    left: "140px",
    border: `1px solid #dfe7f5`,
    borderRadius: "50%",
    backgroundColor: "white",
    cursor: "pointer"
  },
  img: {
    width: "14px"
  },
  profile_image: {
    objectFit: "cover",
    height: "182px",
    width: "182px",
    borderRadius: "50%"
  },
  danger: {
    color: theme.palette.error.main
  },
  sideHeader: {
    fontSize: "18px",
    fontFamily: "Inter SemiBold"
  },
  details: {
    borderTop: `1px solid #dfe7f5`,
    margin: "15px 0px 0px",
    padding: "25px 0px",
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "20px"
  },
  label: {
    fontFamily: "Inter Medium",
    fontSize: "14px",
    marginBottom: "6px"
  },
  gender: {
    marginTop: "-30px"
  },
  gender_text: {
    fontFamily: "Inter Regular",
    fontSize: "16px"
  },
  profile_container: {
    padding: "40px 0 0 40px",
    [theme.breakpoints.down("sm")]: {
      display: "none"
    }
  },
  updateBtn: {
    width: "290px",
    [theme.breakpoints.down("sm")]: {
      width: "180px"
    }
  },
  verifyBtn: {
    width: "180px"
  },
  otpHelperText: {
    color: theme.palette.text.grey,
    fontSize: "16px",
    fontFamily: "Inter Regular",
    marginTop: "6px"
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
