// Export all routes that should be in the side menu
import React from "react"
import HomeIcon from "@mui/icons-material/Dashboard"
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest"
import GroupIcon from "@mui/icons-material/Group"
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings"
import LockOpenIcon from "@mui/icons-material/LockOpen"

class MenuPath {
  constructor(title, icon, route, alias = null) {
    this.title = title
    this.icon = icon
    this.route = route
    this.alias = alias || title.replace(" ", "_").toLowerCase()
  }
}

export const DashboardMenus = [
  new MenuPath("My Orders", <HomeIcon />, "/user/orders"),
  new MenuPath("Edit Profile", <GroupIcon />, "/user/edit-profile"),
  new MenuPath("Change Password", <AdminPanelSettingsIcon />, "/user/change-password"),
  new MenuPath("Saved Address", <SettingsSuggestIcon />, "/user/address"),
  new MenuPath("Logout", <SettingsSuggestIcon />)
]

export const LoginMenu = [
  new MenuPath("Sign In", <LockOpenIcon />, "/auth/login"),
  new MenuPath("Sign Up", <GroupIcon />, "/auth/signup")
]
