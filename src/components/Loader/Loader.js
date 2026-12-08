import { CircularProgress } from "@mui/material"
import { makeStyles } from "@mui/styles"
import React from "react"

const useStyles = makeStyles({
  bottom: {
    color: "linear-gradient(to right,#D831B4, #6241E9)"
  },
  circle: {
    strokeLinecap: "round"
  }
})

const Loader = () => {
  const classes = useStyles()

  return (
    <div
      style={{
        position: "fixed",
        zIndex: 100,
        top: 10,
        left: 0,
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
      <div
        style={{
          borderRadius: 8,
          width: 50,
          height: 50,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
        <CircularProgress
          variant="indeterminate"
          disableShrink
          classes={{
            circle: classes.circle
          }}
          size={40}
          thickness={4}
        />
      </div>
    </div>
  )
}

export default Loader
