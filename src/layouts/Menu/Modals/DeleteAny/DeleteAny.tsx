import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import { MenuContext } from "../../Menu.context"
import Button from "@/components/Button/Button"
import { useDeleteAny } from "./useDeleteAny"

const DeleteAnyModal = () => {
    const {
        clearModalDeleteAny,
        isDeleteAnyModalOpen,
        setIsDeleteAnyModalOpen,
        refDeleteType,
        refDeleteName,
    } = useContext(MenuContext)

    const { deleteAny, isLoading, setIsLoading, getTextToDelete } = useDeleteAny()

    const getTextToDeleteComp = (): string => {
        const kind = refDeleteType.current
        if (kind === null) return ""
        if (kind === "category") return "la categoría"
        if (kind === "category_item") return "el platillo"
        if (kind === "recursion_category_item") return "el sub-item"
        if (kind === "modifier") return "el modificador"
        if (kind === "family") return "la familia"
        if (kind === "modifier_item") return "la opción"
        return ""
    }

    const clear = (): void => {
        setIsLoading(false)
        clearModalDeleteAny()
    }

    return (
        <PopUp clear={clear} isOpen={isDeleteAnyModalOpen} setIsOpen={setIsDeleteAnyModalOpen}>
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">
                    Eliminar {getTextToDelete()}{" "}
                    <span className="text-red-400">{refDeleteName.current || ""}</span>
                </div>
                <p className="text-[.9rem] text-slate-200 mb-[-10px]">
                    ¿Estás seguro que quieres eliminar {getTextToDeleteComp()}?
                </p>
                <p className="text-[.9rem] text-slate-400 mb-[5px]">
                    * se borrarán todos los datos
                </p>
                <form onSubmit={deleteAny} className="flex gap-5">
                    <Button
                        className="ml-auto mt-4 w-[50%]"
                        btnType="button"
                        type="outline"
                        onClick={() => {
                            setIsDeleteAnyModalOpen(false)
                        }}
                    >
                        Cancelar
                    </Button>
                    <Button
                        className="ml-auto mt-4 w-[50%]"
                        btnType="submit"
                        type="primary"
                        isLoading={isLoading}
                    >
                        Eliminar
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default DeleteAnyModal
