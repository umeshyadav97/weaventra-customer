import React, { useState, useEffect } from "react"
import Checkbox from "./Checkbox"
import CrossIcon from "@local/assets/images/icons/cross-icon.svg"
import CustomSlider from "./Slider"
import { Grid, InputBase } from "@mui/material"
import Image from "next/image"

const DropdownRange = ({
  items = [],
  searchEnabled,
  searchPlaceholder = "",
  selectedItems = [],
  onSelect,
  ShowSlider,
  SliderValue,
  SliderMax,
  SliderMin,
  SliderStep,
  SliderData,
  SliderStartlabel,
  SliderEndlabel,
  ShowSliderField,
  SlectItemcls
}) => {
  const [query, setQuery] = useState("")
  const [filteredItems, setFilteredItems] = useState([])

  useEffect(() => {
    setFilteredItems(items)
  }, [items])

  useEffect(() => {
    setFilteredItems(
      items?.filter((item) => item?.label.toLowerCase().includes(query?.toLowerCase()))
    )
    // eslint-disable-next-line
  }, [query])

  const onToggle = (value) => {
    let newSelectedItems = []
    if (selectedItems.some((item) => item.value === value)) {
      // remove case
      newSelectedItems = selectedItems.filter((item) => item.value !== value)
    } else {
      //add case
      newSelectedItems = [...selectedItems].concat(items.filter((item) => item.value === value))
    }
    if (onSelect) {
      onSelect(newSelectedItems)
    }
  }

  const onSliderChange = (min) => {
    if (onSelect) {
      onSelect(min)
    }
  }

  return (
    <div
      className={{
        boxSizing: "border-box",
        border: "1px solid var(--color-border)",
        padding: "30px 20px",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 6px 14px 0 rgba(149,157,171,0.4)",
        borderRadius: "14px !important",
        display: "block"
      }}>
      {searchEnabled && (
        <div
          className="row-center"
          style={{
            height: 42
          }}>
          <InputBase
            value={query}
            placeholder={searchPlaceholder}
            onChange={(e) => setQuery(e.target.value)}
            fullWidth
            style={{
              fontSize: 13,
              lineHeight: 20 / 13,
              fontWeight: 500
            }}
          />
          {query !== "" && (
            <div
              onClick={() => {
                setQuery("")
              }}
              className="cursor-pointer">
              <Image src={CrossIcon} alt="cross" style={{ marginBottom: -5, marginRight: 10 }} />
            </div>
          )}
        </div>
      )}
      {ShowSlider ? (
        <Grid item xs={11} style={{ marginLeft: "15px" }}>
          <CustomSlider
            SliderValue={SliderValue}
            SliderMax={SliderMax}
            SliderMin={SliderMin}
            SliderStep={SliderStep}
            SliderData={SliderData}
            SliderStartlabel={SliderStartlabel}
            SliderEndlabel={SliderEndlabel}
            ShowSliderField={ShowSliderField}
            onToggle={onSliderChange}
          />
        </Grid>
      ) : (
        filteredItems.map((item) => (
          <div
            key={item.value}
            className="row-center cursor-pointer"
            onClick={() => onToggle(item.value)}
            style={{ padding: 10, borderTop: "solid 1px #F2F2F7" }}>
            <Checkbox
              isOn={selectedItems.map((item) => item.value).includes(item.value)}
              style={{ marginRight: 10 }}
            />
            <span
              className={SlectItemcls ? SlectItemcls : "c1"}
              style={{ marginTop: -4, whiteSpace: "nowrap" }}>
              {item.label}
            </span>
            {item?.hexcode && (
              <Grid container justify="flex-end" style={{ marginRight: "1em" }}>
                <span className="c1" style={{ marginTop: -4 }}>
                  <div
                    style={{
                      border: "1px solid #A4B3CC",
                      borderRadius: "12px",
                      height: "22px",
                      width: "22px",
                      background: `${item.hexcode}`
                    }}></div>
                </span>
              </Grid>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default DropdownRange
