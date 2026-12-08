import React from "react"
import DeleteImage from "@local/assets/images/icons/popup-delete.svg"
import { makeStyles } from "@mui/styles"
import { Dialog, DialogContent, Typography, useMediaQuery } from "@mui/material"
import TransparentButton from "../Buttons/TransparentButton"
import PrimaryButton from "../Buttons/PrimaryButton"
import Image from "next/image"

const useStyles = makeStyles({
  root: {
    padding: "35px 40px 20px 20px"
  },
  title: {
    fontFamily: "Inter SemiBold"
  },
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: 20
  },
  description: {
    fontFamily: "Inter Medium",
    textAlign: "center",
    marginBottom: 64
  },
  image: {
    marginTop: 15,
    marginBottom: 20,
    height: 110,
    width: 110
  },
  footer: {
    backgroundColor: "#F5F6FA",
    width: "100%",
    padding: "23px 0px",
    display: "flex",
    justifyContent: "center"
  },
  cancelBtn: {
    marginRight: 20,
    height: "48px",
    color: "black",
    border: "1px solid rgb(239, 239, 244)",
    padding: "9px 18px",
    minWidth: "unset",
    background: "white",
    borderRadius: "27px",
    fontFamily: "Inter SemiBold",
    fontSize: "18px"
  },
  submitBtn: {
    borderRadius: 27,
    height: "48px",
    color: "white",
    border: "1px solid rgb(252, 104, 162)",
    padding: "9px 18px",
    minWidth: "unset",
    background: "rgb(252, 104, 162)",
    fontFamily: "Inter SemiBold",
    fontSize: "18px"
  }
})

const DeleteModal = ({ title, description, open, handleClose, handleSubmit }) => {
  const classes = useStyles()
  const matches = useMediaQuery("(max-width:600px)")
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" scroll="body" fullWidth>
      <DialogContent style={{ padding: 0 }}>
        <div className={classes.content}>
          <Image src={DeleteImage} alt="delete" className={classes.image} />
          <Typography variant="h4" align="center" className={classes.title}>
            {title}
          </Typography>
          <div className={classes.description}>
            <span className="p2 text-muted">{description}</span>
          </div>
          <div className={classes.footer}>
            <TransparentButton
              onClick={handleClose}
              className={classes.cancelBtn}
              style={{ width: matches ? 100 : 186 }}>
              Cancel
            </TransparentButton>
            <PrimaryButton
              onClick={handleSubmit}
              className={classes.submitBtn}
              style={{ width: matches ? 100 : 186 }}>
              Delete
            </PrimaryButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteModal
