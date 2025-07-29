import {
    createContext,
    Dispatch,
    RefObject,
    SetStateAction,
    useRef,
    useState
} from "react";
import Wrapper from "./Wrapper";
import { ILog } from "@/shared/interfaces/logs.interfaces";

export const WrapperContext = createContext<IWrapperContext>({} as IWrapperContext);

interface IWrapperContext {
    logs: ILog[];

    setLogs: Dispatch<SetStateAction<ILog[]>>;
}

interface Props {
    children: any;
}

const WrapperContextWrapper = ({
    children
}: Props) => {

    const [logs, setLogs] = useState<ILog[]>([]);

    return (
        <WrapperContext.Provider value={{
            logs,

            setLogs
        }}>
            <Wrapper>
                {children}
            </Wrapper>
        </WrapperContext.Provider>
    )
}

export default WrapperContextWrapper;
