import React from "react"
import CheckboxOnImage from "@local/assets/images/icons/Checkbox-Active.svg"
import CheckboxOffImage from "@local/assets/images/icons/Checbox-Inactive.svg"
import Image from "next/image"

const Checkbox = ({ isOn = false, style = {}, onToggle }) => {
  return (
    <div
      onClick={onToggle}
      style={{
        ...style
      }}
      className="cursor-pointer">
      <Image
        src={isOn ? CheckboxOnImage : CheckboxOffImage}
        alt="check"
        style={{ marginRight: 14, height: 24, width: 24 }}
      />
    </div>
  )
}

export default Checkbox
