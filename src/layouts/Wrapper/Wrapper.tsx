import { useLogger } from "@/hooks/useLogger";
import { Fragment } from "react";

interface Props {
    children: any;
}

function Wrapper({
    children
}: Props) {

    useLogger();

    return (
        <Fragment>
            {children}
        </Fragment>
    )
}

export default Wrapper;