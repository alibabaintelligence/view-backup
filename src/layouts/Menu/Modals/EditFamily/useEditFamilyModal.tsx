import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { editFamilyEndpoint } from "@/services/routes/menu/menu.routes"
import { Dispatch, FormEvent, SetStateAction, useContext, useState } from "react"
import { MenuContext } from "../../Menu.context"
import { ICategoryItemFamilyComplete } from "@/shared/interfaces/menu/menu.interfaces"

interface IUseEditFamilyModalRes {
    isLoadingEditFamily: boolean
    onError: string | null
    setNewName: Dispatch<SetStateAction<string>>
    newName: string
    editFamily: (e: FormEvent<HTMLFormElement>) => void
    setIsLoadingEditFamily: Dispatch<SetStateAction<boolean>>
    setOnError: Dispatch<SetStateAction<string | null>>
    newMin: string
    setNewMin: Dispatch<SetStateAction<string>>
    newMax: string
    setNewMax: Dispatch<SetStateAction<string>>
    hydrate: () => void
}

interface IUseEditFamilyModal {
    (): IUseEditFamilyModalRes
}

export const useEditFamilyModal: IUseEditFamilyModal = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const {
        setIsEditFamilyModalOpen,
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,
        refEditFamily,
    } = useContext(MenuContext)

    const [newName, setNewName] = useState<string>("")
    const [newMin, setNewMin] = useState<string>("")
    const [newMax, setNewMax] = useState<string>("")

    const [isLoadingEditFamily, setIsLoadingEditFamily] = useState<boolean>(false)
    const [onError, setOnError] = useState<string | null>(null)

    const hydrate = (): void => {
        if (refEditFamily.current === null) {
            setNewName("")
            setNewMin("")
            setNewMax("")

            return
        }
        setNewName(refEditFamily.current.name)
        setNewMin(refEditFamily.current.min_select.toString())
        setNewMax(refEditFamily.current.max_select.toString())
    }

    const editFamily = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault()

        const ourRef = refEditFamily.current
        if (selectedCategoryItemDataInfo === null) return
        if (ourRef === null) return
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoadingEditFamily(true)
            const [data, error] = await editFamilyEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    name: newName,
                    min_select: parseInt(newMin),
                    max_select: parseInt(newMax),
                    famuid: ourRef.uid,
                },
            })
            setIsLoadingEditFamily(false)
            if (error !== null) {
                setOnError(error.message)
                return
            }
            if (data === null) return
            addMenuChange()
            setSelectedCategoryItemDataInfo((prev) => {
                if (prev === null) return null

                const prevF: ICategoryItemFamilyComplete[] = prev.multi_families
                    ? prev.multi_families
                    : []
                const newF: ICategoryItemFamilyComplete[] = []

                for (let i = 0; i < prevF.length; i++) {
                    if (prevF[i].uid !== data.family.uid) {
                        newF.push(prevF[i])
                        continue
                    }
                    newF.push({
                        ...prevF[i],
                        name: data.family.name,
                        min_select: data.family.min_select,
                        max_select: data.family.max_select,
                    })
                }

                return {
                    ...prev,
                    multi_families: newF,
                }
            })

            setIsEditFamilyModalOpen(false)
        }
        void doFetch()
    }

    return {
        isLoadingEditFamily,
        onError,
        setNewName,
        newName,
        editFamily,
        setIsLoadingEditFamily,
        setOnError,
        newMin,
        setNewMin,
        newMax,
        setNewMax,
        hydrate,
    }
}
