import EditAddress from "@local/components/cartComponents/editAddress"
import React from "react"

const Editaddress = () => {
  let ID
  if (typeof window !== "undefined") {
    const urlSearchParams = new URLSearchParams(window?.location?.search)
    ID = urlSearchParams.get("ID")
  }
  return <EditAddress id={ID} />
}

export default Editaddress
