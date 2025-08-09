import PopUp from "@/components/PopUp/PopUp"
import styles from "./ModalEditClient.module.css"
import { useContext, useEffect } from "react"
import Button from "@/components/Button/Button"
import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import { AdminContext } from "@/layouts/Admin/Admin.context"
import { useModalEditClient } from "./useModalEditClient"
// import DropDownSearch, { IValue } from "@/components/DropdownSearch/DropdownSearch"

const ModalEditClient = () => {
    const { isOpenModalEditClient, setIsOpenModalEditClient, refClientToUpdate } =
        useContext(AdminContext)

    const {
        onSubmit,
        linkedBusinesses,
        setLinkedBusinesses,
        privileges,
        setPrivileges,
        isLoading,
        setIsLoading,
        onError,
        setOnError,
    } = useModalEditClient()

    const clear = (): void => {
        setLinkedBusinesses([])
        setPrivileges([])
        setIsLoading(false)
        setOnError(null)
        refClientToUpdate.current = null
    }

    const hydrateData = (): void => {
        if (refClientToUpdate.current === null) return

        // TODO: fetch for that info
    }

    useEffect(() => {
        if (!isOpenModalEditClient) return
        hydrateData()
    }, [isOpenModalEditClient])

    return (
        <PopUp clear={clear} isOpen={isOpenModalEditClient} setIsOpen={setIsOpenModalEditClient}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Editar cliente</div>
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <div>HOLA :D</div>

                    {onError !== null && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                        </div>
                    )}

                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoading}
                        btnType="submit"
                        type="primary"
                    >
                        Editar
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default ModalEditClient
