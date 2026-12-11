import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  root: {
    marginLeft: 30,
    marginRight: 30,
    [theme.breakpoints.down("sm")]: {
      marginLeft: 0,
      marginRight: 0
    }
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
  Image: {
    margin: "30px 10px 10px 10px",
    height: "590px",
    [theme.breakpoints.down("md")]: {
      height: "390px"
    },
    [theme.breakpoints.down("sm")]: {
      height: "290px"
    },
    backgroundColor: "#FFF",
    border: "1px solid rgb(223, 231, 245)",
    borderRadius: "8px"
  },
  SRC: {
    height: "100%",
    width: "100%",
    borderRadius: "8px"
  },
  detailImage: {
    margin: "30px 10px 10px 10px",
    height: "320px",
    [theme.breakpoints.down("md")]: {
      height: "220px"
    },
    [theme.breakpoints.down("sm")]: {
      height: "120px"
    },
    borderRadius: "8px",
    backgroundColor: "#F4F7FD",
    cursor: "pointer"
  },
  Heading: {
    textTransform: "capitalize",
    color: "var(--color-text-primary)",
    fontSize: "18px",
    fontWeight: 600,
    letterSpacing: 0,
    lineHeight: "40px",
    fontFamily: "Inter SemiBold"
  },
  SubHeading: {
    textTransform: "capitalize",
    color: "var(--color-text-primary)",
    fontSize: "16px",
    letterSpacing: 0,
    lineHeight: "24px",
    fontFamily: "Inter Regular",
    wordBreak: "break-word"
  },
  Cat_Link: {
    textDecoration: "none"
  },
  Link_text: {
    textTransform: "capitalize",
    color: "#fc68a2",
    fontSize: "16px",
    letterSpacing: 0,
    lineHeight: "24px",
    fontFamily: "Inter Regular",
    wordBreak: "break-word"
  },
  header: {
    fontFamily: "Inter Regular",
    fontSize: "24px",
    fontWeight: 600
  },
  table: {
    minWidth: 500
  }
}))
