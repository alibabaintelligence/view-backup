import { MessagesContext } from "@/context/Messages.context"
import Head from "next/head"
import { useContext } from "react"

const Home = () => {
  const { addToastrMsg } = useContext(MessagesContext)

  return (
    <>
      <Head>
        <title>WhatsApp Frame Dev</title>
        <meta name="description" content="WhatsApp Frame Dev" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <h1>Hola :D</h1>
      <button
        onClick={() => {
          addToastrMsg(
            "Esto es de muchísima informacion que espero que algun dia te sirva muchisimo no manches que padre bro",
            "info"
          )
        }}
      >
        Info
      </button>
      <button
        onClick={() => {
          addToastrMsg("Esto da éxitoooo", "success")
        }}
      >
        Success
      </button>
      <button
        onClick={() => {
          addToastrMsg("Esto es un error hermano...", "error")
        }}
      >
        Error
      </button>
    </>
  )
}
export default Home
