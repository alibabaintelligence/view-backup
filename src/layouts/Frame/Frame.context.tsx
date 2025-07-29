import { createContext, Dispatch, SetStateAction, useState } from "react";
import Frame from "./Frame";

export const FrameContext = createContext<IFrameContext>({} as IFrameContext);

interface IFrameContext {
    isLoadingSendMessage: boolean;

    setIsLoadingSendMessage: Dispatch<SetStateAction<boolean>>;
}

const FrameContextWrapper = () => {

    const [isLoadingSendMessage, setIsLoadingSendMessage] = useState<boolean>(false);

    return (
        <FrameContext.Provider value={{
            isLoadingSendMessage,

            setIsLoadingSendMessage
        }}>
            <Frame />
        </FrameContext.Provider>
    )
}

export default FrameContextWrapper;
