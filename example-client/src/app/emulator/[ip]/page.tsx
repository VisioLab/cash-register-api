"use client"

import {use} from "react"
import PosEmulator from "@/components/PosEmulator"

export default function EmulatorPage({params}: {params: Promise<{ip: string}>}) {
  const {ip} = use(params)
  const ipAddress = decodeURIComponent(ip)

  return (
    <>
      <h1>VisioLab POS Emulator</h1>
      <p>
        Connecting to: <strong>{ipAddress}</strong>
      </p>
      <PosEmulator ipAddress={ipAddress} />
    </>
  )
}
