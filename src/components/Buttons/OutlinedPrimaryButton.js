import { Button } from "@mui/material"
import { withStyles } from "@mui/styles"

const OutlinedPrimaryButton = withStyles(() => ({
  root: ({ wide, style, issecondary = false }) => ({
    color: issecondary ? "#242424" : "#FC68A2",
    background: "#FFFFFF !important",
    border: issecondary ? "2px solid #242424 !important" : "2px solid #FC68A2 !important",
    borderRadius: "8px !important",
    minWidth: wide ? "186px !important" : "unset !important",
    minHeight: "48px !important",
    "&:hover": {
      backgroundColor: issecondary ? "#242424 !important" : "#FC68A2 !important",
      color: "white !important",
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22) !important"
    },
    ...style
  })
}))(Button)

export default OutlinedPrimaryButton
