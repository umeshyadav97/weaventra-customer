import { Button } from "@mui/material"
import { withStyles } from "@mui/styles"

const TransparentButton = withStyles(() => ({
  root: ({ wide, mid, style }) => ({
    color: "black",
    background: "white",
    borderRadius: 27,
    border: "solid 1px #EFEFF4",
    padding: wide ? "18px 40px" : "9px 18px",
    minWidth: wide ? 200 : mid ? 150 : "unset",
    ...style
  })
}))(Button)

export default TransparentButton
