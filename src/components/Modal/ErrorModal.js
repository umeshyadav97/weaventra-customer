import React from "react"
import ErrorImage from "@local/assets/images/icons/popup-error.svg"
import WarnImage from "@local/assets/images/icons/popup-warn.svg"
import Image from "next/image"
import { Button, Dialog, DialogContent, Typography, useMediaQuery } from "@mui/material"

const ErrorModal = ({ title, description, open, handleClose, handleSubmit, isWarning = false }) => {
  const matches = useMediaQuery("(max-width:600px)")
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      style={{ padding: "35px 40px 20px 20px" }}
      PaperProps={{
        style: { borderRadius: 16, marginRight: 0, marginLeft: 0 }
      }}
      maxWidth="sm">
      <DialogContent style={{ padding: 0, overflowX: "hidden" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 24
          }}>
          <Image
            src={isWarning ? WarnImage : ErrorImage}
            alt="img"
            style={{ marginTop: 15, marginBottom: 20, height: 110, width: 110 }}
          />
          <Typography variant="h4" align="center" style={{ marginBottom: 12 }}>
            {title}
          </Typography>
          <div style={{ width: 364, textAlign: "center", marginBottom: 40 }}>
            <span className="p2 text-muted">{description}</span>
          </div>
        </div>
        <div
          style={{
            backgroundColor: "#F5F6FA",
            padding: "23px 20px",
            display: "flex",
            justifyContent: "center"
          }}>
          {handleSubmit ? (
            <>
              <Button
                onClick={handleClose}
                style={{
                  marginRight: 20,
                  width: matches ? 110 : 186,
                  height: "48px",
                  color: "black",
                  border: "1px solid rgb(239, 239, 244)",
                  padding: "9px 18px",
                  minWidth: "unset",
                  background: "white",
                  borderRadius: "27px"
                }}>
                Close
              </Button>
              <Button
                style={{
                  borderRadius: 27,
                  width: matches ? 110 : 186,
                  height: "48px",
                  color: "white",
                  border: "1px solid rgb(252, 104, 162)",
                  padding: "9px 18px",
                  minWidth: "unset",
                  background: "rgb(252, 104, 162)"
                }}
                onClick={handleSubmit}>
                Confirm
              </Button>
            </>
          ) : (
            <Button onClick={handleClose} style={{ width: matches ? 110 : 186 }}>
              Close
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ErrorModal
