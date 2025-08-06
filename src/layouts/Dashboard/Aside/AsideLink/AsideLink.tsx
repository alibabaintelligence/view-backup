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
    const { currentBusiness } = useContext(WrapperContext)
    const isCurrentLink = router.pathname === link

    const getLink = (): TRoute => {
        if (currentBusiness === null) return router.pathname as TRoute
        return link
    }

    return (
        <Link
            href={getLink()}
            className={`${currentBusiness === null ? "pointer-events-none" : ""} flex w-full p-2 rounded-[6px] gap-2 items-center hover:bg-base-200-active ${isCurrentLink ? "!bg-base-200-active" : ""}`}
        >
            <div>
                <AsideLinkIcons className="fill-white" width="15" height="15" type={type} />
            </div>
            <div className="text-[.8rem]">{children}</div>
        </Link>
    )
}
export default AsideLink
