import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef } from "react"
import styles from "./ItemView.module.css"
import { MenuContext } from "../Menu.context"
import ItemViewSkeleton from "./ItemView.skeleton"
import { useItemView } from "./useItemView"
import CompleteModifiers from "./CompleteModifiers/CompleteModifiers"
import InputText from "@/components/InputText/Input"
import { validateInputPrice } from "@/utils/prices"
import Button from "@/components/Button/Button"

const ItemView = () => {
    const {
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
    } = useContext(MenuContext)

    const {
        getBusinessCategoryItemInfo,
        isLoading,
        itemName,
        setItemName,
        itemPrice,
        setItemPrice,
        itemDescription,
        setItemDescription,
        hydrate,
        isUpdateBtnDisabled,
        updateCategoryItem,
        isLoadingUpdateCategoryItem,
        setIsLoadingUpdateCategoryItem,
    } = useItemView()

    // eslint-disable-next-line
    useEffect(hydrate, [selectedCategoryItemDataInfo])

    const controller_getBusinessCategoryItemInfo = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getBusinessCategoryItemInfo.current) return
        controller_getBusinessCategoryItemInfo.current = true

        getBusinessCategoryItemInfo()

        // eslint-disable-next-line
    }, [])

    const clearAndReturn = () => {
        setSelectedCategoryItem(null)
        setIsLoadingUpdateCategoryItem(false)
        setSelectedCategoryItemDataInfo(null)
    }

    return (
        <div className={styles.wrapper}>
            <div className="w-full flex justify-start items-center pb-6">
                <button
                    onClick={clearAndReturn}
                    className="w-fit flex gap-2 items-center rounded-md px-2 hover:bg-base-200-active transition-colors"
                >
                    <div>
                        <ChevronleftIcon width="12.5" height="12.5" className="fill-slate-200" />
                    </div>
                    <div className="text-slate-200 text-[.8rem]">regresar</div>
                </button>
            </div>
            {!isLoading && (
                <form
                    onSubmit={updateCategoryItem}
                    className="flex flex-col gap-4 w-full mb-[60px] pr-[20px]"
                >
                    <div className="text-[1.1rem] flex gap-2 items-center text-slate-200">
                        Información
                    </div>
                    <div className="w-full flex gap-4">
                        <div className="flex flex-col flex-1 gap-4">
                            <InputText
                                required
                                type="text"
                                value={itemName}
                                setValue={setItemName}
                                id="edit-name-category-item"
                                label="Nombre"
                                name="category-item-name"
                                maxLength={254}
                                className={styles.input_wrapper}
                            />
                            <InputText
                                required
                                type="text"
                                value={itemPrice}
                                setValue={(np: string) => {
                                    const parsed = validateInputPrice(np)
                                    setItemPrice(parsed)
                                }}
                                id="edit-price-category-item"
                                label="Precio"
                                name="category-item-price"
                                className={styles.input_wrapper}
                            />
                        </div>
                        <div className="flex w-[500px] ml-auto">
                            <InputText
                                isTextArea
                                required
                                type="text"
                                value={itemDescription}
                                setValue={setItemDescription}
                                id="edit-description-category-item"
                                label="Descripción"
                                name="category-item-description"
                                className={styles.input_wrapper}
                            />
                        </div>
                    </div>
                    <div className="flex w-full justify-end h-[35px]">
                        <Button
                            type="primary"
                            disabled={isUpdateBtnDisabled()}
                            btnType="submit"
                            size="sm"
                            isLoading={isLoadingUpdateCategoryItem}
                        >
                            Actualizar
                        </Button>
                    </div>
                </form>
            )}
            <div className={styles.wrapper_container}>
                {isLoading && <ItemViewSkeleton />}
                {!isLoading && selectedCategoryItemDataInfo !== null && (
                    <>
                        <CompleteModifiers value={selectedCategoryItemDataInfo} />
                    </>
                )}
            </div>
        </div>
    )
}

export default ItemView
