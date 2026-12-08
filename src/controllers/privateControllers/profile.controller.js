import helpers from "@local/helpers/helpers"
import { Toast } from "@local/helpers/toasts/toastHelper"
import { profileConstants } from "@local/helpers/validators/profileConstants"
import { useProfileModel } from "@local/models/privateModels/profile.model"
import { useState } from "react"

const useProfileController = () => {
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [isPhoneVerified, setIsPhoneVerified] = useState(false)
  const [sendOtpBtn, setSendOtpBtn] = useState(false)
  const [verifyOtpBtn, setVerifyOtpBtn] = useState(false)
  const [verifyOtp, setVerifyOtp] = useState(false)
  const [original, setOrginal] = useState(null)
  const [record, setRecord] = useState(null)
  const [otp, setOtp] = useState("")
  const [errors, setErrors] = useState(profileConstants.validationRules())
  const [cropModal, setCropModal] = useState(false)
  const [cancelModal, setCancelModal] = useState(false)
  const [file, setFile] = useState(null)
  const [fileName, setFileName] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [imageLoader, setImageLoader] = useState(true)
  const open = Boolean(anchorEl)

  const upm = useProfileModel()

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleCropModal = (status) => {
    setCropModal(status)
    setFile(null)
    setFileName(null)
    handleClose()
  }

  const handleCancelModal = () => {
    handleClose()
    setCancelModal(true)
  }

  const handleFileChange = (e) => {
    setAnchorEl(null)
    const temp = e.target.files[0]
    const size = temp.size / 1024 / 1024 // Calculated file size in mb
    if (size > 50) {
      Toast.error("Sorry, Your file is too large. Only 50MB is allowed.")
      return
    }
    // This is done so that you can upload the same pic again
    e.target.value = ""
    setFile(URL.createObjectURL(temp))
    setFileName(temp)
    setCropModal(true)
  }

  const handleCropImage = async (canvas, status) => {
    if (status) {
      canvas.toBlob(
        (blob) => {
          changeImage(blob)
        },
        "image/png",
        1
      )
    } else {
      changeImage(fileName)
    }
    setCropModal(false)
  }

  const changeImage = (file) => {
    if (file) {
      setImageLoader(true)
      const data = new FormData()
      data.append("media", file)
      data.append("media_type", "IMAGE")
      data.append("content_type", "IMG/JPG")
      uploadToServer(data)
    }
  }

  const uploadToServer = async (data) => {
    try {
      const resp = await upm.uploadMedia(data)
      if (resp.success) {
        const img_id = resp.data.id
        const payload = {
          id: img_id
        }
        const res = await upm.getMedia(payload)
        if (res.success) {
          const img_url = res.data.media_url
          setRecord({
            ...record,
            profile_picture: img_id,
            profile_picture_url: img_url
          })
        }
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Uploading Image`)
    } finally {
      setFile(null)
      setFileName(null)
      setImageLoader(false)
    }
  }

  const handleRemoveImage = () => {
    setRecord({ ...record, profile_picture: null, profile_picture_url: null })
    setCancelModal(false)
  }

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

  const handleCountryCode = (value) => {
    let tempData = { ...record }
    tempData["country_code"] = `+${value}`
    setRecord(tempData)
  }

  const tick = () => {
    setTimeout(function () {
      setSendOtpBtn(true)
    }, 30000)
    setSendOtpBtn(false)
  }

  const handleSendOTP = async () => {
    if (!sending) {
      const payload = {
        phone: record.phone,
        country_code: record.country_code
      }
      try {
        setSending(true)
        const resp = await upm.sendOTP(payload)
        if (resp.success) {
          Toast.success(resp.data.message || "OTP sent successfully")
          tick()
          setVerifyOtp(true)
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error Sending OTP`)
      } finally {
        setSending(false)
      }
    }
  }

  const handleVerifyOTP = async () => {
    if (!sending) {
      const payload = {
        otp_code: otp,
        phone: record.phone,
        country_code: record.country_code
      }
      try {
        setSending(true)
        const resp = await upm.updatePhone(payload)
        if (resp.success) {
          Toast.success(resp.data.message || "Phone number updated successfully")
          fetchRecord()
          setSendOtpBtn(false)
          setVerifyOtp(false)
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error verifying OTP`)
      } finally {
        setOtp("")
        setSending(false)
      }
    }
  }

  const handleUpdateProfile = async () => {
    if (!sending) {
      const { isValid, error } = helpers.validate(record, errors)
      setErrors({ ...error })
      if (isValid) {
        const payload = { ...record }
        delete payload.country_code
        delete payload.phone
        try {
          setSending(true)
          const resp = await upm.updateProfile(payload)
          if (resp.success) {
            setOrginal(record)
            Toast.success(resp.data.message || "Profile Updated Successfully")
            history.push("/home")
          }
        } catch (e) {
          const msg =
            typeof e.data?.error?.message === "string"
              ? e.data?.error?.message
              : e.data?.error?.message[0]
          Toast.error(msg || `Error Updating Profile`)
        } finally {
          setSending(false)
        }
      }
    }
  }

  const handleUpdateProfileImage = async () => {
    if (!sending) {
      const { isValid, error } = helpers.validate(record, errors)
      setErrors({ ...error })
      if (isValid) {
        const payload = { ...record }
        delete payload.country_code
        delete payload.phone
        try {
          setSending(true)
          const resp = await upm.updateProfile(payload)
          if (resp.success) {
            setOrginal(record)
            Toast.success(resp.data.message || "Profile Updated Successfully")
          }
        } catch (e) {
          const msg =
            typeof e.data.error?.message === "string"
              ? e.data.error?.message
              : e.data.error?.message[0]
          Toast.error(msg || `Error Updating Profile`)
        } finally {
          setSending(false)
        }
      }
    }
  }

  const fetchRecord = async () => {
    try {
      setLoading(true)
      const resp = await upm.fetchDetails()
      if (resp.success) {
        let result = resp.data
        if (!result.country_code) {
          result.country_code = "+1"
        }
        setRecord(result)
        setOrginal(result)
        setIsPhoneVerified(result.phone_verified)
      }
    } catch (e) {
      const msg =
        typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
      Toast.error(msg || `Error Fetching Profile. Please Refresh`)
    } finally {
      setLoading(false)
      setImageLoader(false)
    }
  }

  return {
    loading,
    sending,
    open,
    anchorEl,
    imageLoader,
    errors,
    cropModal,
    file,
    cancelModal,
    isPhoneVerified,
    verifyOtpBtn,
    sendOtpBtn,
    verifyOtp,
    record,
    original,
    otp,
    handleCountryCode,
    handleClick,
    handleClose,
    handleFileChange,
    handleCancelModal,
    handleChange,
    handleCropImage,
    handleCropModal,
    changeImage,
    setCancelModal,
    handleRemoveImage,
    handleUpdateProfile,
    handleVerifyOTP,
    setOtp,
    handleSendOTP,
    fetchRecord,
    setVerifyOtpBtn,
    setSendOtpBtn,
    setIsPhoneVerified,
    setVerifyOtp,
    handleUpdateProfileImage
  }
}

export default useProfileController
