import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  container: {
    padding: "37px 10px 182px 10px",
    display: "flex",
    flexDirection: "column"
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
  header_border: {
    paddingBottom: "20px",
    maxWidth: "496px",
    borderBottom: `1px solid ${theme.palette.text.lightgrey}`
  },
  header: {
    fontFamily: "Inter SemiBold",
    fontSize: "24px"
  },
  form_container: {
    display: "grid",
    gridTemplateColumns: "repeat(1, 1fr)",
    maxWidth: "496px",
    marginTop: "40px",
    gap: "15px"
  },
  label: {
    fontFamily: "Inter medium",
    fontSize: "14px",
    marginBottom: "10px"
  },
  submitBtn: {
    marginTop: "10px"
  },
  btnText: {
    fontFamily: "Inter SemiBold",
    fontSize: "18px"
  },
  outline_btn: {
    color: theme.palette.secondary.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.secondary.main}`,
    borderRadius: "8px",
    width: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  }
}))
