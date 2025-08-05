import MessagesContextWrapper from "@/context/Messages.context"
import WrapperContextWrapper from "@/layouts/Wrapper/Wrapper.context"
import Head from "next/head"
import "@/styles/globals.css"
import type { AppProps } from "next/app"

const App = ({ Component, pageProps }: AppProps) => {
    return (
        <>
            <Head>
                <title>Riko Admin</title>
                <meta name="description" content="Riko Admin" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <MessagesContextWrapper>
                <WrapperContextWrapper>
                    <Component {...pageProps} />
                </WrapperContextWrapper>
            </MessagesContextWrapper>
        </>
    )
}

export default App
