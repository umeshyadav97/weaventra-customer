import { Close } from "@mui/icons-material"
import {
  Button,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  MenuItem,
  Typography
} from "@mui/material"
import { makeStyles, withStyles } from "@mui/styles"
import Dropdown from "../dropdown"
import InputField from "../InputField"
import React, { useState } from "react"
import MuiDialogTitle from "@mui/material/DialogTitle"
import useOnlineOrderDetailsController from "@local/controllers/privateControllers/orders/onlineOrder.details.controller"

const reasons = [
  {
    id: 1,
    text: `Product not required anymore`
  },
  {
    id: 2,
    text: `Incorrect size ordered`
  },
  {
    id: 3,
    text: `Ordered by mistake`
  },
  {
    id: 4,
    text: `Want to change style/color`
  },
  {
    id: 5,
    text: `Duplicate Order`
  },
  {
    id: 8,
    text: `Other Reason`
  }
]

const useStyles = makeStyles((theme) => ({
  root: {
    position: "absolute",
    top: "50%",
    left: "50%",
    borderRadius: 0
  },
  content: {
    marginBottom: 30,
    maxWidth: 460,
    width: 460,
    [theme.breakpoints.down("xs")]: {
      width: 275
    }
  },
  input: {
    padding: "0px 20px",
    marginTop: 20
  },
  subTitle: {
    color: "var(--color-text-secondary)",
    fontFamily: "Inter Regular",
    fontSize: 16,
    padding: "0px 20px"
  },
  label: {
    fontFamily: "Inter Medium",
    fontSize: 14,
    marginBottom: 10
  },
  reason: {
    marginTop: 10
  },
  outline_btn: {
    color: theme.palette.secondary.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.secondary.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  }
}))

const styles = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(2)
  },
  closeButton: {
    position: "absolute",
    right: theme.spacing(1),
    top: theme.spacing(3),
    color: theme.palette.grey[900],
    height: 40
  },
  title: {
    fontFamily: "Inter SemiBold",
    fontSize: 18
  }
})

const DialogTitle = withStyles(styles)((props) => {
  const { children, classes, onClose, ...other } = props
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography variant="h4" className={classes.title}>
        {children}
      </Typography>
      {onClose ? (
        <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
          <Close />
        </IconButton>
      ) : null}
    </MuiDialogTitle>
  )
})

const CancelOrder = ({ title, open, handleClose, ID }) => {
  const { handleCancelOrder } = useOnlineOrderDetailsController()
  const classes = useStyles()
  const [record, setRecord] = useState({ reason: "", other_reason: "" })

  const handleChange = (key) => (event) => {
    let tempData = { ...record }
    tempData[key] = event.target.value
    setRecord(tempData)
  }

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogContent className={classes.content}>
        <DialogTitle id="customized-dialog-title" onClose={handleClose}>
          {title}
        </DialogTitle>
        <Typography variant="h4" className={classes.subTitle}>
          Please select the reason for cancellation
        </Typography>
        <Grid container direction="column" spacing={2} className={classes.input}>
          {/* Reason */}
          <Grid item xs={12}>
            <Typography variant="h4" className={classes.label}>
              Reason
            </Typography>
            <Dropdown
              variant="outlined"
              labelId="dropdown-label"
              id="reason"
              defaultValue="Product not required anymore"
              fullWidth
              style={{ padding: "2px" }}
              onChange={handleChange("reason")}>
              {reasons.map((item) => (
                <MenuItem key={item.id} value={item.text}>
                  {item.text}
                </MenuItem>
              ))}
            </Dropdown>
            {record.reason === "Other Reason" && (
              <InputField
                id="parent_category"
                type="text"
                placeholder="Enter Reason"
                variant="outlined"
                value={record.other_reason}
                onChange={handleChange("other_reason")}
                multiline
                rows={4}
                fullWidth
                className={classes.reason}
              />
            )}
          </Grid>
          <Grid item>
            <Button
              style={{ width: "100%", marginTop: 20 }}
              onClick={() => handleCancelOrder(ID, record)}
              className={classes.outline_btn}>
              Cancel
            </Button>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  )
}

export default CancelOrder
