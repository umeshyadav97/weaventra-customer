import { Button } from "@mui/material"
import { withStyles } from "@mui/styles"

const OutlinedPrimaryButton = withStyles(() => ({
  root: ({ wide, style, issecondary = false }) => ({
    color: issecondary ? "var(--color-text-primary)" : "var(--color-primary)",
    background: "var(--color-surface) !important",
    border: issecondary ? "1px solid var(--color-text-primary) !important" : "1px solid var(--color-primary) !important",
    borderRadius: "var(--radius-md) !important",
    minWidth: wide ? "186px !important" : "unset !important",
    minHeight: "48px !important",
    "&:hover": {
      backgroundColor: issecondary ? "var(--color-text-primary) !important" : "var(--color-primary) !important",
      color: "white !important",
      boxShadow: "var(--shadow-sm) !important"
    },
    ...style
  })
}))(Button)

export default OutlinedPrimaryButton
