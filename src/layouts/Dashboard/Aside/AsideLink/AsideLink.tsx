import Link from "next/link"
import { TRoute } from "@/utils/routes.types"
import AsideLinkIcons from "./AsideLink.icons"
import { TAsideLinkIcon } from "./AsideLink.types"
import { useRouter } from "next/router"
import { useContext } from "react"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"

interface Props {
    link: TRoute
    type: TAsideLinkIcon
    children: string
}

const AsideLink = ({ link, type, children }: Props) => {
    const router = useRouter()
    const isCurrentLink = router.pathname === link

    const { currentBusinessMenuPendingUpdates } = useContext(WrapperContext)

    return (
        <Link
            href={link}
            className={`flex w-full p-2 rounded-[6px] gap-2 items-center hover:bg-base-200-active ${isCurrentLink ? "!bg-base-200-active" : ""}`}
        >
            <div>
                <AsideLinkIcons className="fill-white" width="15" height="15" type={type} />
            </div>
            <div className="text-[.8rem]">{children}</div>

            {type === "overview" && currentBusinessMenuPendingUpdates !== 0 && (
                <div className="ml-auto bg-base-600 flex items-center justify-center text-[.8rem] p-1 rounded-full min-w-[17.5px] h-[17.5px] text-slate-200">
                    {currentBusinessMenuPendingUpdates}
                </div>
            )}
        </Link>
    )
}
export default AsideLink
