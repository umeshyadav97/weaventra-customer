import { addressConstants } from "@local/helpers/validators/AddressConstants"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { useState } from "react"
import helpers from "@local/helpers/helpers"
import { useAddAddress } from "@local/models/cart-model/add-address.model"
import { useRouter } from "next/router"

const useAddAddressConstroller = () => {
  const [sending, setSending] = useState(false)
  const [record, setRecord] = useState(addressConstants.newAddress())
  const [errors, setErrors] = useState(addressConstants.validationRules())
  const [countries, setCountries] = useState([
    "India",
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "Germany",
    "France",
    "Singapore",
    "Japan"
  ]);
  const [states, setStates] = useState([])
  const router = useRouter()

  const aam = useAddAddress()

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

  // const fetchCountries = async () => {
  //   try {
  //     const resp = await aam.getCountry()
  //     if (resp.success) {
  //       const result = resp.data
  //       setCountries(result)
  //     }
  //   } catch (e) {
  //     const msg =
  //       // typeof e?.data?.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
  //       Toast?.error(msg || `Error Fetching Country List. Please Refresh`)
  //   }
  // }

  const handleStateChange = async (ID) => {
    try {
      const resp = await aam.getState(ID)
      if (resp.success) {
        const result = resp.data
        setStates(result)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching States List. Please Refresh`)
    }
  }

  const handleAddAddress = async (handleTab) => {
    if (!sending) {
      const { isValid, error } = helpers.validate(record, errors)
      setErrors({ ...error })
      if (isValid) {
        try {
          setSending(true)
          const resp = await aam.savedAddress(record)
          if (resp.success) {
            Toast.success("New Address Added Successfully")
            if (handleTab) {
              handleTab("shipping")
            } else {
              router.push("/user/address")
            }
          }
        } catch (e) {
          const msg =
            typeof e?.data?.error?.message === "string"
              ? e.data.error?.message
              : e.data?.error?.message[0]
          Toast.error(msg || `Error Adding Address`)
          setSending(false)
        }
      }
    }
  }

  return {
    record,
    errors,
    countries,
    states,
    handleChange,
    handleCountryCode,
    handleCountryChange,
    handleStateChange,
    handleCheckBox,
    // fetchCountries,
    handleAddAddress
  }
}

export default useAddAddressConstroller
