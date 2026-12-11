import { Button } from "@mui/material"
import { withStyles } from "@mui/styles"

const PrimaryButton = withStyles(() => ({
  root: ({ isDisabled, wide, sizeFlag, mid, style }) => ({
    color: isDisabled ? "var(--color-text-muted)" : "#fff",
    background: isDisabled ? "var(--color-surface-muted)" : "var(--color-primary)",
    borderRadius: "var(--radius-md)",
    fontFamily: "Inter SemiBold",
    fontWeight: 600,
    fontSize: sizeFlag ? "18px" : "16px",
    minWidth: wide ? 186 : mid ? 150 : "unset",
    minHeight: 48,
    "&:hover": {
      background: isDisabled ? "var(--color-surface-muted)" : "var(--color-primary-hover)",
      boxShadow: "var(--shadow-sm)"
    },
    ...style
  })
}))(Button)

export default PrimaryButton
