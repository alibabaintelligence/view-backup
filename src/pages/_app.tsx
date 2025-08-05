import MessagesContextWrapper from "@/context/Messages.context"
import WrapperContextWrapper from "@/layouts/Wrapper/Wrapper.context"
import "@/styles/globals.css"
import type { AppProps } from "next/app"

const App = ({ Component, pageProps }: AppProps) => {
    return (
        <MessagesContextWrapper>
            <WrapperContextWrapper>
                <Component {...pageProps} />
            </WrapperContextWrapper>
        </MessagesContextWrapper>
    )
}

export default App
