const { makeStyles } = require("@mui/styles")

export const heroStyles = makeStyles((theme) => ({
  root: () => ({
    top: 0,
    [theme.breakpoints.between("md", "sm")]: {
      paddingLeft: "40px"
    },
    [theme.breakpoints.down("xs")]: {
      paddingLeft: "20px"
    }
  }),
  hero_img: {
    width: "100%",
    maxHeight: "376px",
    [theme.breakpoints.down("md")]: {
      display: "none"
    }
  }
}))
