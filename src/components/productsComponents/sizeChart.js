import { ChevronRight, Close } from "@mui/icons-material"
import {
  Button,
  Dialog,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material"
import { useState } from "react"
import MuiDialogTitle from "@mui/material/DialogTitle"
import MuiDialogContent from "@mui/material/DialogContent"
import networkManager from "@local/network/core/networkManager"
import { API } from "@local/network/core"
import { withStyles } from "@mui/styles"
import { useStyles } from "@local/styles/Products/productDetails"

export default function SizeChart(props) {
  const [open, setOpen] = useState(false)
  const [measurementData, setMeasurementData] = useState([])

  const handleClickOpen = () => {
    setOpen(true)
    if (!measurementData.length) {
      getMeasurementDetails()
    }
  }
  const handleClose = () => {
    setOpen(false)
  }

  const getMeasurementDetails = async () => {
    const instance = networkManager(API.PRODUCTS.SIZE_CHART)
    const resp = await instance.request({}, [props?.product_id, "measurement"])
    if (resp.success) {
      let resData = []
      for (let i of resp.data) {
        resData.push({
          id: i.id,
          title: i.title,
          size_name: i.size,
          tol_positive: i.tol_positive,
          tol_negative: i.tol_negative
        })
      }
      setMeasurementData(resData)
    }
  }
  const styles = useStyles()
  return (
    <div>
      <Button
        onClick={handleClickOpen}
        color="secondary"
        style={{ marginTop: "16px" }}
        endIcon={<ChevronRight style={{ marginBottom: "-3px" }} />}>
        Size Chart
      </Button>

      <Dialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        maxWidth="lg"
        fullWidth>
        <DialogTitle id="customized-dialog-title" onClose={handleClose}>
          Size Chart(in)
        </DialogTitle>
        {measurementData.length > 0 && measurementData[0].size_name !== null ? (
          <DialogContent>
            <TableContainer component={Paper}>
              <Table className={styles.table} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Title</StyledTableCell>
                    <StyledTableCell>TOL(+)</StyledTableCell>
                    <StyledTableCell>TOL(-)</StyledTableCell>
                    {measurementData[0]?.size_name?.map((data, index) => (
                      <StyledTableCell key={index} align="left">
                        {data.title}
                      </StyledTableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {measurementData.map((data, index) => (
                    <TableRow key={index}>
                      <StyledTableCell component="th" scope="row">
                        {data.title} (in)
                      </StyledTableCell>
                      <StyledTableCell key={index} align="left">
                        {data.tol_positive || "-"}
                      </StyledTableCell>

                      <StyledTableCell key={index} align="left">
                        {data.tol_negative || "-"}
                      </StyledTableCell>
                      {measurementData[index]?.size_name?.map((data, index) => (
                        <StyledTableCell key={index} align="left">
                          {data.value || "-"}
                        </StyledTableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
        ) : (
          <Typography style={{ padding: "0px 28px 28px 28px" }}>
            Size chart is not available
          </Typography>
        )}
      </Dialog>
    </div>
  )
}

const StyledTableCell = withStyles(() => ({
  head: {
    backgroundColor: "#F4F7FD",
    fontColor: "#242424",
    fontSize: "14px",
    fontWeight: 500
  },
  body: {
    fontSize: "14px",
    textTransform: "capitalize"
  }
}))(TableCell)

const styles = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(3)
  },
  closeButton: {
    position: "absolute",
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: "black"
  }
})

const DialogTitle = withStyles(styles)((props) => {
  const { children, classes, onClose, ...other } = props
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography style={{ fontSize: "18px", fontWeight: 600 }}>{children}</Typography>
      {onClose ? (
        <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
          <Close />
        </IconButton>
      ) : null}
    </MuiDialogTitle>
  )
})

const DialogContent = withStyles((theme) => ({
  root: {
    padding: theme.spacing(2)
  }
}))(MuiDialogContent)
