"use client"

import {Chip} from "@mui/material"
import usePosStore from "@/lib/store"

const ConnectionState = () => {
  const connectionState = usePosStore((state) => state.connectionState)
  return (
    <Chip
      label={`Connection: ${connectionState}`}
      color={
        connectionState === "OPEN"
          ? "success"
          : connectionState === "CLOSED"
            ? "error"
            : connectionState === "CONNECTING"
              ? "info"
              : "warning"
      }
    />
  )
}

export default ConnectionState
