import { createContext, Dispatch, SetStateAction, useState, useRef } from "react"
import { IToastr, TToastrTypes } from "@/components/Toastr/Toastr.types"

export const MessagesContext = createContext<IMessagesContext>({} as IMessagesContext)

interface IMessagesContext {
  addToastrMsg: (text: string, type: TToastrTypes) => void
  toastrMsgs: IToastr[]
  setToastrMsgs: Dispatch<SetStateAction<IToastr[]>>
}

interface Props {
  children: any
}

const MessagesContextWrapper = ({ children }: Props) => {
  const [toastrMsgs, setToastrMsgs] = useState<IToastr[]>([])
  const hashSetSeedsMsgs = useRef<Set<string>>(new Set())

  const addToastrMsg = (text: string, type: TToastrTypes): void => {
    if (hashSetSeedsMsgs.current.has(text)) return
    hashSetSeedsMsgs.current.add(text)

    // Create unique id
    const id: string = String(new Date().getTime() + Math.random())

    setToastrMsgs((prev: IToastr[]) => [
      ...prev,
      {
        id,
        text,
        type,
      },
    ])
  }

  return (
    <MessagesContext.Provider
      value={{
        addToastrMsg,
        toastrMsgs,
        setToastrMsgs,
      }}
    >
      {children}
    </MessagesContext.Provider>
  )
}

export default MessagesContextWrapper
