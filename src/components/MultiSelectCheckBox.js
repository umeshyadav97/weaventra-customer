import * as React from "react"
import OutlinedInput from "@mui/material/OutlinedInput"
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import ListItemText from "@mui/material/ListItemText"
import Select from "@mui/material/Select"
import Checkbox from "./Checkbox"

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
}

export default function MultiSelectCheckBox({
  filterTag,
  items,
  selectedItems,
  handleChange,
  handleCheckBox,
  styles
}) {
  return (
    <div>
      <FormControl sx={{ m: 1, width: 300, ...styles }}>
        <InputLabel id="demo-multiple-checkbox-label">{filterTag}</InputLabel>
        <Select
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={selectedItems}
          onChange={handleChange}
          style={{ borderRadius: 8, height: 40 }}
          input={<OutlinedInput label={filterTag} />}
          renderValue={(selected) => selected.join(", ")}
          MenuProps={MenuProps}>
          {items.map((item) => (
            <MenuItem key={item.value} onClick={() => handleCheckBox(item)} value={item?.label}>
              <Checkbox isOn={selectedItems?.map((val) => val)?.includes(item.label)} />
              <ListItemText primary={item?.label} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  )
}
