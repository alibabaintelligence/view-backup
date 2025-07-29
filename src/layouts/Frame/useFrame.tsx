import { useFetch } from "@/hooks/useFetch";
import { ISendAMessageData, sendAMessageEndpoint } from "@/services/routes/bots.routes";
import { useContext } from "react";
import { FrameContext } from "./Frame.context";
import { WrapperContext } from "../Wrapper/Wrapper.context";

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
    const {
        setLogs
    } = useContext(WrapperContext);
    const fetch = useFetch();

    const sendAMessage = (msg: string): void => {
        const doFetch = async (): Promise<void> => {
            setMsgs(prev => [
                ...prev,
                {
                    inception: "client",
                    text: msg
                }
            ]);
            setLogs(prev => [
                ...prev,
                {
                    log: "internal",
                    name: msg,
                    body: ""
                }
            ]);
            const response = await fetch<ISendAMessageData | null>(sendAMessageEndpoint({
                body: {
                    text: {
                        body: msg,
                    },
                    type: "text",
                    from: "+524423723456",
                    to: "635198926354583",
                    id: "1234567890",
                    timestamp: "",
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