import UtensilsIcon from "@/components/Icons/utensils"
import CommentsIcon from "@/components/Icons/comments"
import UserTieIcon from "@/components/Icons/user-tie"
import PhoneVolumeIcon from "@/components/Icons/phone-volume"
import { SVGProps } from "react"
import { TAsideLinkIcon } from "./AsideLink.types"

interface Props extends SVGProps<SVGSVGElement> {
    type: TAsideLinkIcon
}

const AsideLinkIcons = ({ type, ...props }: Props) => {
    return (
        <>
            {type === "overview" && <UtensilsIcon {...props} />}
            {type === "comments" && <CommentsIcon {...props} />}
            {type === "calls" && <PhoneVolumeIcon {...props} />}
            {type === "admin" && <UserTieIcon {...props} />}
        </>
    )
}

export default AsideLinkIcons
