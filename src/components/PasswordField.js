import React, { useState, useEffect } from "react"
import { makeStyles, withStyles } from "@mui/styles"
import {
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  OutlinedInput
} from "@mui/material"
import Image from "next/image"
import Visibility from "@local/assets/images/icons/eye.svg"
import VisibilityOff from "@local/assets/images/icons/eye-off.svg"

const InputField = withStyles({
  root: {
    "& .MuiOutlinedInput-root": {
      borderRadius: 7,
      padding: "3px 3px"
    },
    fontSize: 14,
    lineHeight: 20 / 13,
    fontWeight: 500
  }
})(FormControl)

const useStyles = makeStyles(() => ({
  imageSrc: {
    height: "12px",
    width: "16px",
    marginRight: "12px",
    "&:hover": {
      background: "none"
    }
  }
}))

const PasswordField = ({
  handleChange,
  showPassword = false,
  label,
  placeholder,
  error,
  helperText,
  ...rest
}) => {
  const [isVisible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(showPassword)
  }, [showPassword])

  const classes = useStyles()
  return (
    <InputField variant="outlined" {...rest}>
      <OutlinedInput
        id={label}
        type={isVisible ? "text" : "password"}
        onChange={handleChange}
        placeholder={placeholder}
        error={error}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={() => setVisible(!isVisible)}
              edge="end"
              className={classes.imageSrc}>
              {isVisible ? (
                <Image src={VisibilityOff} alt="off" />
              ) : (
                <Image src={Visibility} alt="on" />
              )}
            </IconButton>
          </InputAdornment>
        }
      />
      <FormHelperText id={label + "helper"} error={error}>
        {helperText}
      </FormHelperText>
    </InputField>
  )
}

export default PasswordField
