import * as React from "react"
import OutlinedInput from "@mui/material/OutlinedInput"
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import ListItemText from "@mui/material/ListItemText"
import Select from "@mui/material/Select"
import { Grid } from "@mui/material"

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

export default function MultiSelectChip({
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
        <InputLabel>{filterTag}</InputLabel>
        <Select
          multiple
          value={selectedItems || []}
          onChange={handleChange}
          input={<OutlinedInput label={filterTag} />}
          style={{ borderRadius: 8, height: 40 }}
          renderValue={(selected) => selected.join(", ")}
          MenuProps={MenuProps}>
          {items.map((item) => (
            <MenuItem key={item.value} onClick={() => handleCheckBox(item)} value={item.label}>
              <ListItemText primary={item?.label} />
              {item?.hexcode && (
                <Grid container justifyContent="flex-end" style={{ marginRight: "1em" }}>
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
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  )
}
