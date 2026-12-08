import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles({
  productImage: {
    objectFit: "contain",
    objectPosition: "center",
    padding: "12px",
    boxSizing: "border-box"
  },
  image_container: {
    position: "relative",
    width: "100%",
    aspectRatio: "1 / 1",
    overflow: "hidden",
    border: "1px solid #DFE7F5",
    borderRadius: 8,
    backgroundColor: "#fff"
  },
  top_right: {
    position: "absolute",
    top: "8px",
    right: "10px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  Heading: {
    fontSize: "24px",
    fontWeight: 600,
    letterSpacing: 0,
    lineHeight: "40px",
    marginBottom: "40px"
  },
  SubHeading: {
    color: "#242424",
    fontSize: "16px",
    fontWeight: 500,
    letterSpacing: 0,
    lineHeight: "24px"
  },
  NoReviewAddedBody: {
    color: "#708099",
    fontSize: "14px",
    fontWeight: 500,
    letterSpacing: 0,
    lineHeight: "22px",
    textAlign: "center",
    marginTop: "16px",
    marginBottom: "30px"
  }
})