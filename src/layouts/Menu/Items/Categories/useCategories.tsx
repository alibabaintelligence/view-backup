import { MessagesContext } from "@/context/Messages.context"
import { WrapperContext } from "@/layouts/Wrapper/Wrapper.context"
import { updateActiveCategoryItemEndpoint } from "@/services/routes/menu/menu.routes"
import { useContext, useState } from "react"

interface IUseCategoriesRes {
    isLoading: boolean
    updateActiveCategoryItem: (uid: string, status: boolean, callback: () => void) => void
}

interface IUseCategories {
    (): IUseCategoriesRes
}

export const useCategories: IUseCategories = () => {
    const { currentBusiness, addMenuChange } = useContext(WrapperContext)
    const { addToastrMsg } = useContext(MessagesContext)

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const updateActiveCategoryItem = (uid: string, status: boolean, callback: () => void): void => {
        if (currentBusiness === null) return

        const doFetch = async (): Promise<void> => {
            setIsLoading(true)
            const [_, error] = await updateActiveCategoryItemEndpoint({
                urlArgs: {
                    buid: currentBusiness.uid,
                },
                body: {
                    status: status,
                    catitemuid: uid,
                },
            })
            setIsLoading(false)
            if (error !== null) {
                addToastrMsg(error.message, "error")
                return
            }
            addMenuChange()
            callback()
        }
        void doFetch()
    }

    return {
        isLoading,
        updateActiveCategoryItem,
    }
}
