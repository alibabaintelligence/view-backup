import { useFetch } from "@/hooks/useFetch";
import { sendAMessageEndpoint } from "@/services/routes/bots.routes";
import { useContext } from "react";
import { FrameContext } from "./Frame.context";

interface IUseFrameRes {
    sendAMessage: () => void;
}

interface IUseFrame {
    (): IUseFrameRes
}

export const useFrame: IUseFrame = () => {

    const {
        setIsLoadingSendMessage
    } = useContext(FrameContext);
    const fetch = useFetch();

    const sendAMessage = (): void => {
        const doFetch = async (): Promise<void> => {
            const response = await fetch(sendAMessageEndpoint({
                body: {}
            }), setIsLoadingSendMessage);
            if (response === null) return;
            const [data] = response;

            

        };
        void doFetch();
    }

    return {
        sendAMessage
    };
};