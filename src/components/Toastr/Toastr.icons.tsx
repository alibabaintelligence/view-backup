import { TToastrTypes } from "./Toastr.types"
import CircleInfoIcon from "@/components/Icons/circle-info"
import CircleCheckIcon from "@/components/Icons/circle-check"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import { SVGProps } from "react"

interface Props extends SVGProps<SVGSVGElement> {
  type: TToastrTypes
}

const ToastrIcons = ({ type, ...props }: Props) => {
  return (
    <>
      {type === "info" && <CircleInfoIcon {...props} />}
      {type === "error" && <CircleExclamationIcon {...props} />}
      {type === "success" && <CircleCheckIcon {...props} />}
    </>
  )
}

export default ToastrIcons
