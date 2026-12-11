import { Toast } from "@local/helpers/toasts/toastHelper"
import { useCartListing } from "@local/models/cart-model/cart.model"
import { useAddressModel } from "@local/models/privateModels/address.modal"
import { useState } from "react"


const addressData =
  [
    {
      "id": 1,
      "first_name": "Umesh",
      "last_name": "Yadav",
      "is_default": true,
      "address_one": "House No. 25, Main Road",
      "address_two": "Near Hanuman Temple",
      "city": "Varanasi",
      "state": "Uttar Pradesh",
      "country": "India",
      "zip_code": "221001",
      "country_code": "+91",
      "phone": "9876543210"
    },
    {
      "id": 2,
      "first_name": "Rahul",
      "last_name": "Sharma",
      "is_default": false,
      "address_one": "Flat No. 302, Green Residency",
      "address_two": "Sector 15",
      "city": "Noida",
      "state": "Uttar Pradesh",
      "country": "India",
      "zip_code": "201301",
      "country_code": "+91",
      "phone": "9876543211"
    },
    {
      "id": 3,
      "first_name": "Priya",
      "last_name": "Verma",
      "is_default": false,
      "address_one": "45 MG Road",
      "address_two": "Near City Mall",
      "city": "Bengaluru",
      "state": "Karnataka",
      "country": "India",
      "zip_code": "560001",
      "country_code": "+91",
      "phone": "9876543212"
    }
  ]


const useAddressConstroller = () => {
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [address, setAddress] = useState(addressData)
  const [addressId, setAddressId] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [updating, setUpdating] = useState(false)

  const cm = useCartListing()
  const uam = useAddressModel()

  // const fetchSavedAddresses = async () => {
  //   try {
  //     setLoading(true)
  //     const resp = await cm.savedAddress()
  //     if (resp.success) {
  //       const temp = resp.data
  //       if (temp.results.length) {
  //         let arr = []
  //         arr = temp.results.map((item) => ({
  //           ...item,
  //           is_delivery_address: item.is_default
  //         }))
  //         setAddressId(arr[0].id)

  //         setAddress(arr)
  //       } else {
  //         setAddress(temp.results)
  //       }
  //     }
  //   } catch (e) {
  //     const msg =
  //       typeof e.data.error?.message === "string" ? e.data.error?.message : e.data.error?.message[0]
  //     Toast.error(msg || `Error Fetching Addresses List. Please Refresh`)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const handleDeleteAddress = async () => {
    if (!deleting) {
      try {
        setDeleting(true)
        const resp = await cm.deleteAddress(confirmDelete.id)
        if (resp.success) {
          Toast.success("Address Deleted Successfully")
          if (confirmDelete.id === addressId) {
            setAddressId(null)
          }
          // fetchSavedAddresses()
        }
      } catch (e) {
        const msg =
          typeof e.data.error?.message === "string"
            ? e.data.error?.message
            : e.data.error?.message[0]
        Toast.error(msg || `Error Deleting Address`)
      } finally {
        setDeleting(false)
        setConfirmDelete(false)
      }
    }
  }

  const handleDefault = async (item) => {
    if (!updating) {
      try {
        const payload = {
          is_default: true
        }
        setUpdating(true)
        const resp = await uam.updateDefaultAddress(item.id, payload)
        if (resp.success) {
          Toast.success("Address marked as default")
          fetchSavedAddresses()
          window.scrollTo(0, 0)
        }
      } catch (e) {
        const msg =
          typeof e.data?.error?.message === "string"
            ? e.data.error?.message
            : e.data?.error?.message[0]
        Toast.error(msg || `Error updating address default status`)
      } finally {
        setUpdating(false)
      }
    }
    setUpdating(false)
  }

  return {
    loading,
    address,
    confirmDelete,
    setConfirmDelete,
    // fetchSavedAddresses,
    handleDeleteAddress,
    handleDefault
  }
}

export default useAddressConstroller
