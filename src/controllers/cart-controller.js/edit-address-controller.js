import { addressConstants } from "@local/helpers/validators/AddressConstants"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { useState } from "react"
import helpers from "@local/helpers/helpers"
import { useAddAddress } from "@local/models/cart-model/add-address.model"
import { useRouter } from "next/router"

const useEditAddressConstroller = () => {
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [record, setRecord] = useState(addressConstants.newAddress())
  const [errors, setErrors] = useState(addressConstants.validationRules())
  const aam = useAddAddress()
  const router = useRouter()

  const handleChange = (key) => (event) => {
    let tempData = { ...record }
    tempData[key] = event.target.value
    setRecord(tempData)

    if (errors[key] !== undefined) {
      let tempErrors = { ...errors }
      tempErrors[key] = helpers.onChangeValidate(tempData[key], tempErrors[key])
      setErrors(tempErrors)
    }
  }

  const handleCountryChange = (event) => {
    let tempData = { ...record }
    tempData["country"] = event.target.value
    tempData["state"] = "-1"
    setRecord(tempData)

    if (errors["country"] !== undefined) {
      let tempErrors = { ...errors }
      tempErrors["country"] = helpers.onChangeValidate(tempData["country"], tempErrors["country"])
      setErrors(tempErrors)
    }
  }

  const handleCountryCode = (value) => {
    let tempData = { ...record }
    tempData["country_code"] = `+${value}`
    setRecord(tempData)

    if (errors["country_code"] !== undefined) {
      let tempErrors = { ...errors }
      tempErrors["country_code"] = helpers.onChangeValidate(
        tempData["country_code"],
        tempErrors["country_code"]
      )
      setErrors(tempErrors)
    }
  }

  const handleCheckBox = () => {
    let tempData = { ...record }
    tempData["is_default"] = !tempData["is_default"]
    setRecord(tempData)
  }

  const fetchRecord = async (ID) => {
    try {
      setLoading(true)
      const resp = await aam.fetchAddress(ID)
      if (resp.success) {
        const result = resp.data
        setRecord(result)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Address. Please Refresh`)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateAddress = async (ID, handleTab) => {
    if (!sending) {
      const { isValid, error } = helpers.validate(record, errors)
      setErrors({ ...error })
      if (isValid) {
        try {
          setSending(true)
          const resp = await aam.editAddress(ID, record)
          if (resp.success) {
            Toast.success(resp?.data?.message || "Address Updated Successfully")
            if (handleTab) {
              handleTab("shipping")
            } else {
              router.push("/user/address")
            }
          }
        } catch (e) {
          const msg =
            typeof e.data.error?.message === "string"
              ? e.data.error?.message
              : e.data.error?.message[0]
          Toast.error(msg || `Error Adding Address`)
          setSending(false)
        }
      }
    }
  }

  return {
    loading,
    record,
    errors,
    fetchRecord,
    handleChange,
    handleCountryCode,
    handleCountryChange,
    handleCheckBox,
    handleUpdateAddress
  }
}

export default useEditAddressConstroller
