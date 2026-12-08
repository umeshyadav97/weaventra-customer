import moment from "moment"

export function Dates() {
  function addInCurrent(amount, unit = "minutes") {
    return moment(new Date()).add(amount, unit)
  }

  return {
    addInCurrent
  }
}

const convertDateFormat = (date) => {
  const timeStamp = new Date(date)
  const timeString = timeStamp.toString().split(" ")
  const customDate = `${timeString[1]} ${timeString[2]}, ${timeString[3]}`
  return customDate
}

const getLocalTime = (date) => {
  const localTime = new Date(`${date} UTC`)
  let hours = localTime.getHours()
  const AmOrPm = hours >= 12 ? "PM" : "AM"
  hours = hours % 12 || 12
  let minutes = localTime.getMinutes()
  if (minutes < 10) {
    minutes = "0" + minutes
  }
  const customTime = `${hours}:${minutes} ${AmOrPm}`
  return customTime
}

const getTime = (date) => {
  const temp = new Date(date)
  let hours = temp?.getHours()
  const AmOrPm = hours >= 12 ? "PM" : "AM"
  hours = hours % 12 || 12
  let minutes = temp?.getMinutes()
  if (minutes < 10) {
    minutes = "0" + minutes
  }
  const customTime = `${hours}:${minutes} ${AmOrPm}`
  return customTime
}

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "April",
  "May",
  "June",
  "July",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
]

const getFormattedDate = (date, format) => {
  if (date) {
    if (format) {
      date = new Date(date)
      var year = date.getFullYear()
      var month = (1 + date.getMonth()).toString()
      month = month.length > 1 ? month : "0" + month
      var day = date.getDate().toString()
      day = day.length > 1 ? day : "0" + day
      let monthName = monthNames[date.getMonth()]
      if (format.toLowerCase() === "yyyy-mm-dd".toLowerCase()) {
        return year + "-" + month + "-" + day
      } else if (format.toLowerCase() === "mmddyyyy".toLowerCase()) {
        return monthName + " " + day + " " + year
      }
    } else {
      date = new Date(date)
      let year = date.getFullYear()
      let month = monthNames[date.getMonth()]
      let day = date.getDate().toString()
      day = day.length > 1 ? day : "0" + day

      return day + "-" + month + "-" + year
    }
  }
}

const getNewerDateDays = (date, days) => {
  var d = new Date(date)
  var pastDate = d.getDate() + days
  d.setDate(pastDate)
  return d
}

export { convertDateFormat, getLocalTime, getTime, getFormattedDate, getNewerDateDays }
