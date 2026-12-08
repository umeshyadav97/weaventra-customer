import { FormControl, FormHelperText, OutlinedInput } from "@mui/material"
import { withStyles } from "@mui/styles"
import React from "react"

const InputField = withStyles({
  root: {
    "& label.Mui-focused": {},
    "& .MuiOutlinedInput-root": {
      borderRadius: 8,
      padding: "3px 3px"
    },
    fontSize: 14,
    fontWeight: 500
  }
})(FormControl)

const PhoneInputField = ({ label, error, onChange, helperText, placeholder, ...props }) => (
  <InputField variant="outlined" {...props}>
    <OutlinedInput
      id={label}
      onChange={onChange}
      placeholder={placeholder}
      type="number"
      error={error}
      {...props}
    />
    <FormHelperText id={label + "helper"} error={error}>
      {helperText}
    </FormHelperText>
  </InputField>
)

export default PhoneInputField
