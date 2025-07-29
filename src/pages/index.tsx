import FrameContextWrapper from "@/layouts/Frame/Frame.context";
import Head from "next/head";

export default function Home() {
	return (
		<>
			<Head>
				<title>WhatsApp Frame Dev</title>
				<meta name="description" content="WhatsApp Frame Dev" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" />
			</Head>
			<FrameContextWrapper />
		</>
	)
}
