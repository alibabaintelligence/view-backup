import ToastrWrapper from "@/components/Toastr/Toastr"
import { Fragment } from "react"

interface Props {
    children: any
}

const Wrapper = ({ children }: Props) => {
    return (
        <Fragment>
            <ToastrWrapper />
            {children}
        </Fragment>
    )
}

export default Wrapper
