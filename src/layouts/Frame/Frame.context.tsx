import { createContext, Dispatch, SetStateAction, useState } from "react";
import Frame from "./Frame";
import { IMsg } from "@/shared/interfaces/bots.interfaces";

export const FrameContext = createContext<IFrameContext>({} as IFrameContext);

interface IFrameContext {
    isLoadingSendMessage: boolean;
    msgs: IMsg[]

    setIsLoadingSendMessage: Dispatch<SetStateAction<boolean>>;
    setMsgs: Dispatch<SetStateAction<IMsg[]>>
}

const FrameContextWrapper = () => {

    const [isLoadingSendMessage, setIsLoadingSendMessage] = useState<boolean>(false);
    const [msgs, setMsgs] = useState<IMsg[]>([]);

    return (
        <FrameContext.Provider value={{
            isLoadingSendMessage,
            msgs,

            setIsLoadingSendMessage,
            setMsgs
        }}>
            <Frame />
        </FrameContext.Provider>
    )
}

export default FrameContextWrapper;
