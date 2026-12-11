import { TextField } from "@mui/material"
import { withStyles } from "@mui/styles"

const InputField = withStyles({
  root: (props) => ({
    "& .MuiOutlinedInput-root": {
      borderRadius: 8,
      border: "1px solid var(--color-border)",
      paddingLeft: "8px"
    },
    "& .MuiFormHelperText-root": {
      textAlign: props.helpertextright ? "right" : "left",
      fontFamily: "Inter Medium",
      fontSize: 14,
      color: "#F36666"
    },
    "&::placeholder": {
      color: "red"
    },
    fontSize: 14,
    lineHeight: 20 / 13,
    fontWeight: 500
  })
})(TextField)
export default InputField
