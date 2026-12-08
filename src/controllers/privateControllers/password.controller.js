import helpers from "@local/helpers/helpers"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { passwordConstants } from "@local/helpers/validators/PasswordConstants"
import { useUserSession } from "@local/hooks/userSession"
import { usePassWordModel } from "@local/models/privateModels/password.modal"
import { UserState } from "@local/redux/dispatcher/UserState"
import { IS_LOGGED } from "@local/storage/StorageKeys"
import { useRouter } from "next/router"
import { useState } from "react"

const usePasswordController = () => {
  const router = useRouter()
  const userSession = useUserSession()
  const [updating, setUpdating] = useState(false)
  const [record, setRecord] = useState(passwordConstants.newPassword())
  const [errors, setErrors] = useState(passwordConstants.validationRules())
  const upm = usePassWordModel()

  const handleChange = (key) => (event) => {
    let tempData = { ...record }
    tempData[key] = event.target.value
    setRecord(tempData)

    if (errors[key] !== undefined) {
      let tempErrors = { ...errors }
      tempErrors[key] = helpers.onChangeValidate(tempData[key], tempErrors[key])
      if (key === "confirm_password" && tempData[key].length > 0) {
        if (tempData[key] !== record.new_password) {
          tempErrors[key].valid = false
          tempErrors[key].message = "New Password & Confirm Password doesn't match"
        } else {
          tempErrors[key].valid = true
          tempErrors[key].message = ""
        }
      }
      setErrors(tempErrors)
    }
  }

  const handleChangePassword = async () => {
    if (!updating) {
      let { isValid, error } = helpers.validate(record, errors)
      setErrors({ ...error })
      if (record.new_password !== record.confirm_password) {
        isValid = false
        setErrors({
          ...error,
          confirm_password: {
            valid: false,
            message: "New Password & Confirm Password doesn't match"
          }
        })
        return
      }
      if (isValid) {
        try {
          setUpdating(true)
          const payload = {
            current_password: record.current_password,
            new_password: record.new_password
          }
          const resp = await upm.updatePassword(payload)
          if (resp.success) {
            Toast.success(`Password Changed Successfully`)
            localStorage.clear()
            userSession.deleteSession()
            UserState.logout()
            StorageManager.removeItem(IS_LOGGED)
            router.push("/auth/login")
          }
        } catch (e) {
          const msg =
            typeof e.data.error?.message === "string"
              ? e.data.error?.message
              : e.data.error?.message[0]
          Toast.error(msg || `Error Updating Password`)
          setUpdating(false)
        }
        setUpdating(false)
      }
    }
  }

  return { record, errors, handleChange, handleChangePassword }
}

export default usePasswordController
