import PopUp from "@/components/PopUp/PopUp"
import { useContext } from "react"
import { MenuContext } from "../../Menu.context"
import Button from "@/components/Button/Button"
import { useDoForcedMenuUpdate } from "./useDoForcedMenuUpdate"

const DoForcedMenuUpdateModal = () => {
    const { isDoForcedMenuUpdateModalOpen, setIsDoForcedMenuUpdateModalOpen } =
        useContext(MenuContext)

    const { isLoading, setIsLoading, doForceMenuUpdate } = useDoForcedMenuUpdate()

    const clear = (): void => {
        setIsLoading(false)
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isDoForcedMenuUpdateModalOpen}
            setIsOpen={setIsDoForcedMenuUpdateModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">Actualizar menú a agentes</div>
                <p className="text-[.9rem] text-slate-200 mb-[-10px]">
                    ¿Estás seguro que quieres actualizar el menú en{" "}
                    <span className="text-red-400">su estado actual</span> a los agentes?
                </p>
                <p className="text-[.9rem] text-slate-400 mb-[5px]">
                    * los cambios podrán tardar algunos minutos
                </p>
                <form onSubmit={doForceMenuUpdate} className="flex gap-5">
                    <Button
                        className="ml-auto mt-4 w-[50%]"
                        btnType="button"
                        type="outline"
                        onClick={() => {
                            setIsDoForcedMenuUpdateModalOpen(false)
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
                        Actualizar
                    </Button>
                </form>
            </div>
        </PopUp>
    )
}

export default DoForcedMenuUpdateModal
