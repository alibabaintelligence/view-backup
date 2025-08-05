import EyeIcon from "@/components/Icons/eye"
import EyeSlashIcon from "@/components/Icons/eye-slash"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> {
    type: "eye" | "eye-slash" | "error"
}

const InputIcons = ({ type, ...props }: Props) => {
    return (
        <>
            {type === "eye" && <EyeIcon {...props} />}
            {type === "eye-slash" && <EyeSlashIcon {...props} />}
            {type === "error" && <CircleExclamationIcon {...props} />}
        </>
    )
}

export default InputIcons
