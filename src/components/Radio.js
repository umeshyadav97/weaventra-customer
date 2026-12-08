import React, { useState, useEffect } from "react"
import RadioOnImage from "@local/assets/images/icons/radio-filled.svg"
import RadioOffImage from "@local/assets/images/icons/radio-unfilled.svg"
import Image from "next/image"
import { Typography } from "@mui/material"

const Radio = ({ isOn = false, label = "", style = {}, onToggle = () => {} }) => {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    setEnabled(isOn)
  }, [isOn])
  return (
    <div
      onClick={() => {
        onToggle()
      }}
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        cursor: "pointer",
        userSelect: "none",
        ...style
      }}>
      <Image
        src={enabled ? RadioOnImage : RadioOffImage}
        alt="img"
        style={{ marginRight: 14, height: 20, width: 20 }}
      />
      <Typography variant="body2">{label}</Typography>
    </div>
  )
}

export default Radio
