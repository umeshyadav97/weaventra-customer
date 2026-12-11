import { IS_LOGGED } from "@local/storage/StorageKeys"
import StorageManager from "@local/storage/StorageManager"
import { useRouter } from "next/router"
import { useState } from "react"

const useOrderController = () => {
  const navigate = useRouter()
  const [activeTab, setActiveTab] = useState("online")
  const IsLogged = StorageManager.get(IS_LOGGED)

  const changeTab = (value) => {
    if (value) {
      setActiveTab(value)
    }
  }

  const steps = [
    {
      title: "Online Orders",
      tab: "online",
      id: 1
    },
    // {
    //   title: "In Store Order",
    //   tab: "in-store",
    //   id: 2
    // }
  ]

  return {
    steps,
    activeTab,
    changeTab,
    navigate,
    IsLogged
  }
}

export default useOrderController
