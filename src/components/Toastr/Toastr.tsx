import { MessagesContext } from "@/context/Messages.context"
import { useContext } from "react"
import { createPortal } from "react-dom"
import styles from "./Toastr.module.css"
import { IToastr } from "./Toastr.types"
import ToastrIcons from "./Toastr.icons"

const Toastr = () => {
  const { toastrMsgs } = useContext(MessagesContext)

  return (
    <div className={styles.container}>
      {toastrMsgs.map((value: IToastr, index: number) => {
        return (
          <div key={index} className={`${styles.msg} ${styles[value.type]}`}>
            <ToastrIcons type={value.type} />
            {value.text}
          </div>
        )
      })}
    </div>
  )
}

const ToastrWrapper = () => {
  return <>{createPortal(<Toastr />, document.body)}</>
}
export default ToastrWrapper
