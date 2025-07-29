import { useFetch } from "@/hooks/useFetch";
import { ISendAMessageData, sendAMessageEndpoint } from "@/services/routes/bots.routes";
import { useContext } from "react";
import { FrameContext } from "./Frame.context";

interface IUseFrameRes {
    sendAMessage: (msg: string) => void;
}

interface IUseFrame {
    (): IUseFrameRes
}

export const useFrame: IUseFrame = () => {

    const {
        setIsLoadingSendMessage,
        setMsgs
    } = useContext(FrameContext);
    const fetch = useFetch();

    const sendAMessage = (msg: string): void => {
        const doFetch = async (): Promise<void> => {
            const response = await fetch<ISendAMessageData | null>(sendAMessageEndpoint({
                body: {
                    msg
                }
            }), setIsLoadingSendMessage);
            if (response === null) return;
            const [data] = response;
            if (data === null) return;

            setMsgs(prev => [
                ...prev,
                data.msg
            ]);
        };
        void doFetch();
    }

    return {
        sendAMessage
    };
};