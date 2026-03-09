"use client"

import {Button, Chip, Divider} from "@mui/material"
import {Pos} from "@/lib/client"
import Stack from "@mui/material/Stack"
import Basket from "./Basket"
import ConnectionState from "./ConnectionState"
import usePosStore from "@/lib/store"
import {useEffect, useState} from "react"
import {useShallow} from "zustand/shallow"
import {HiOutlineRefresh} from "react-icons/hi"

interface Props {
  ipAddress: string
}

const PosEmulator = ({ipAddress}: Props) => {
  const [pos, setPos] = useState<Pos>()

  const connect = () => {
    const ws = new WebSocket(
      ipAddress === "echo" ? "wss://ws.postman-echo.com/raw" : `ws://${ipAddress}/visiolab-cash-register`,
    )
    setPos(new Pos(ws))
  }

  const reconnect = () => {
    console.log("reconnecting")
    connect()
  }

  useEffect(() => {
    connect()
    return () => pos?.ws.close()
  }, [ipAddress])

  const state = usePosStore(
    useShallow((s) => ({
      paymentInProgress: s.paymentInProgress,
      paymentMethod: s.paymentMethod,
      qrCodeContent: s.qrCodeContent,
      surveyResult: s.surveyResult,
    })),
  )
  return (
    <Stack direction="row" spacing={6}>
      <Stack spacing={2} sx={{minWidth: 450}}>
        <Divider>Connection</Divider>
        <ConnectionState />
        <Button variant="contained" onClick={reconnect}>
          Reconnect <HiOutlineRefresh />
        </Button>
        <Divider>Actions</Divider>
        <Button variant="contained" onClick={() => pos?.paymentSuccess()}>
          Payment Success
        </Button>
        <Button variant="contained" onClick={() => pos?.paymentFailure()}>
          Payment Failure
        </Button>
        <Button variant="contained" onClick={() => pos?.updateBasket()}>
          Update Basket
        </Button>
        <Button variant="contained" onClick={() => pos?.articleWeighed()}>
          Article Weighed
        </Button>
        <Button variant="contained" onClick={() => pos?.weighingFailed()}>
          Weighing Failed
        </Button>
        <Button variant="contained" onClick={() => pos?.syncArticles()}>
          Sync Articles
        </Button>
        <Button variant="contained" onClick={() => pos?.guestAuthenticated()}>
          Guest Authenticated
        </Button>
        <Button variant="contained" onClick={() => pos?.guestRemoved()}>
          Guest Removed
        </Button>
        <Button variant="contained" onClick={() => pos?.showDialog()}>
          Show Dialog
        </Button>
        <Button variant="contained" onClick={() => pos?.closeDialog()}>
          Close Dialog
        </Button>
      </Stack>
      <Stack spacing={2} sx={{minWidth: 450}}>
        <Divider>Basket</Divider>
        <Basket />
        <Divider>State</Divider>
        <Chip
          label={`Payment in progress: ${state.paymentInProgress} `}
          color="primary"
          variant={state.paymentInProgress ? "filled" : "outlined"}
        />
        <Chip
          label={`Payment method: ${state.paymentMethod ?? ""}`}
          color="primary"
          variant={state.paymentMethod ? "filled" : "outlined"}
        />
        <Chip
          label={`QR code content: ${state.qrCodeContent ?? ""}`}
          color="primary"
          variant={state.qrCodeContent ? "filled" : "outlined"}
        />
        <Chip label={`Survey result: ${state.surveyResult}`} color="primary" />
      </Stack>
    </Stack>
  )
}

export default PosEmulator
