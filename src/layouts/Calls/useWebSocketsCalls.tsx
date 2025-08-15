import { v4 as uuidv4 } from "uuid"
import { WS_BASE_URL } from "@/config/api"
import { ENVIRONMENT } from "@/config/rules"
import { useEffect, useState, useRef, useContext } from "react"
import { WrapperContext } from "../Wrapper/Wrapper.context"
import { ICallReduced } from "@/shared/interfaces/calls/calls.interfaces"

type TCallMessageEvent = "call_created" | "call_content_created"

export type ICallMessage = {
    uid: string // Internal
    event: TCallMessageEvent
    call_uid: string
    business_uid: string
    call: ICallReduced
}

interface IUseWebSocketsCallsRes {
    messages: ICallMessage[]
    sendMessage: (msg: object) => void
}
interface IUseWebSocketsCalls {
    (): IUseWebSocketsCallsRes
}

export const useWebSocketsCalls: IUseWebSocketsCalls = () => {
    const [messages, setMessages] = useState<ICallMessage[]>([])
    const wsRef = useRef<WebSocket | null>(null)
    const { currentBusiness } = useContext(WrapperContext)

    useEffect(() => {
        if (currentBusiness === null) return
        const businessUid = currentBusiness.uid

        const ws = new WebSocket(`${WS_BASE_URL}/${businessUid}`)
        wsRef.current = ws

        ws.onopen = () => {
            if (ENVIRONMENT === "dev") {
                console.log("[WS]: Conectado al WebSocket para business:", businessUid)
            }
        }

        ws.onmessage = (event) => {
            const data: ICallMessage = JSON.parse(event.data)
            if (ENVIRONMENT === "dev") {
                console.log("[WS]: Event:", data)
            }
            setMessages((prev) => [
                ...prev,
                {
                    ...data,
                    uid: uuidv4(),
                },
            ])
        }

        ws.onerror = (err) => {
            // Sí error en prod
            console.error("WebSocket error:", err)
        }

        ws.onclose = () => {
            if (ENVIRONMENT === "dev") {
                console.log("[WS]: WebSocket cerrado para business:", businessUid)
            }
        }

        // Cleanup cuando el componente se desmonte o cambie businessUid
        return () => {
            ws.close()
        }
    }, [currentBusiness])

    const sendMessage = (msg: object) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify(msg))
        }
    }

    return { messages, sendMessage }
}
