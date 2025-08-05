import { Fragment } from "react"

interface Props {
  children: any
}

const Wrapper = ({ children }: Props) => {
  return <Fragment>{children}</Fragment>
}

export default Wrapper
