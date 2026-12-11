import React, { useState, useCallback } from "react"
import {
  Button,
  Dialog,
  DialogContent,
  Grid,
  Slider,
  Typography,
  useMediaQuery
} from "@mui/material"
import { makeStyles, withStyles } from "@mui/styles"
import { RotateLeft, RotateRight, ZoomIn, ZoomOut } from "@mui/icons-material"
import "react-image-crop/dist/ReactCrop.css"
import MuiDialogTitle from "@mui/material/DialogTitle"
import MuiDialogActions from "@mui/material/DialogActions"
import Cropper from "react-easy-crop"
import getCroppedImg from "./cropImage"

const styles2 = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(3),
    backgroundColor: "#242424"
  },
  title: {
    fontFamily: "Inter SemiBold",
    fontSize: 18,
    color: "#ffffff"
  }
})

const DialogTitle = withStyles(styles2)((props) => {
  const { children, classes, ...other } = props
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography variant="h5" className={classes.title}>
        {children}
      </Typography>
    </MuiDialogTitle>
  )
})

const DialogActions = withStyles(() => ({
  root: {
    margin: 0,
    padding: "0px 20px 20px 20px",
    display: "flex",
    justifyContent: "space-around"
  }
}))(MuiDialogActions)

const useStyles = makeStyles((theme) => ({
  root: {
    position: "absolute",
    top: "50%",
    left: "50%",
    borderRadius: 0
  },
  content: {
    marginTop: 20
  },
  backIcon: {
    marginRight: 16
  },
  frontIcon: {
    marginLeft: 16
  },
  btnText: {
    fontFamily: "Inter SemiBold",
    fontSize: 18
  },
  cropContainer: {
    position: "relative",
    width: "100%",
    background: "#333",
    height: 400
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
  },
  outline_sec_btn: {
    color: theme.palette.text.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.text.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.text.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  }
}))

const CropModal = ({ imgSrc, open, handleClose, changeImage }) => {
  const classes = useStyles()
  const matches = useMediaQuery("(max-width:600px)")
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [rotation, setRotation] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const showCroppedImage = useCallback(async () => {
    try {
      // eslint-disable-next-line no-unused-vars
      const croppedImage = await getCroppedImg(imgSrc, croppedAreaPixels, rotation, changeImage)
      HandleCloseDialog()
    } catch (e) {
      console.error(e)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [croppedAreaPixels, rotation])

  const HandleCloseDialog = () => {
    setRotation(0)
    setZoom(1)
    handleClose()
  }

  return (
    <Dialog
      open={open}
      onClose={HandleCloseDialog}
      scroll="body"
      // className={classes.root}
      maxWidth="sm"
      fullWidth>
      <DialogTitle id="customized-dialog-title">Crop Image</DialogTitle>
      <DialogContent>
        <div>
          <div className={classes.cropContainer}>
            <Cropper
              image={imgSrc}
              crop={crop}
              rotation={rotation}
              zoom={zoom}
              showGrid={false}
              aspect={4 / 4}
              onCropChange={setCrop}
              onRotationChange={setRotation}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
              maxZoom={50}
              objectFit="vertical-cover"
              cropShape="round"
            />
          </div>
          <div>
            <Grid container direction="row" justifyContent="space-between" mt={1}>
              <Grid item xs={12} sm={10}>
                <Grid container>
                  <Grid item xs={12} sm={1} display="flex" alignItems="center">
                    <ZoomOut
                      style={{
                        color: "var(--color-primary)",
                        cursor: "pointer"
                      }}
                      onClick={() => zoom > 1 && setZoom(zoom - 1)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={10}>
                    <Slider
                      value={zoom}
                      min={1}
                      max={50}
                      step={1}
                      aria-labelledby="Zoom"
                      onChange={(e, zoom) => setZoom(zoom)}
                      style={{ width: "95%", marginTop: "2px" }}
                    />
                  </Grid>
                  <Grid itemxs={12} sm={1} display="flex" alignItems="center">
                    <ZoomIn
                      style={{
                        color: "var(--color-primary)",
                        cursor: "pointer"
                      }}
                      onClick={() => zoom < 50 && setZoom(zoom + 1)}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={2} display="flex" alignItems="center">
                <Grid container>
                  <Grid item>
                    <RotateLeft
                      style={{
                        color: "var(--color-primary)",
                        cursor: "pointer"
                      }}
                      onClick={() => setRotation(rotation + 90)}
                    />
                  </Grid>
                  <Grid item>
                    <RotateRight
                      style={{
                        color: "var(--color-primary)",
                        cursor: "pointer"
                      }}
                      onClick={() => setRotation(rotation - 90)}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </div>
        </div>
      </DialogContent>
      <DialogActions>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Button
              fullWidth
              variant="outlined"
              wide={matches ? false : true}
              isSecondary={true}
              onClick={HandleCloseDialog}
              className={classes.outline_sec_btn}>
              <Typography variant="h4" className={classes.btnText}>
                Cancel
              </Typography>
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button
              fullWidth
              variant="contained"
              wide={matches ? false : true}
              color="primary"
              onClick={showCroppedImage}
              className={classes.outline_btn}>
              <Typography variant="h4" className={classes.btnText}>
                Upload
              </Typography>
            </Button>
          </Grid>
        </Grid>
      </DialogActions>
    </Dialog>
  )
}

export default CropModal
