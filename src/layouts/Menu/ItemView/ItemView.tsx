import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import ChevronleftIcon from "@/components/Icons/chevron-left"
import { useContext, useEffect, useRef, useState } from "react"
import styles from "./ItemView.module.css"
import { MenuContext } from "../Menu.context"
import ItemViewSkeleton from "./ItemView.skeleton"
import { useItemView } from "./useItemView"
import CompleteModifiers from "./CompleteModifiers/CompleteModifiers"
import InputText from "@/components/InputText/Input"
import { validateInputPrice } from "@/utils/prices"
import Button from "@/components/Button/Button"
import { TCurrentCatItemView } from "./ItemView.types"
import MultiItems from "./MultiItems/MultiItems"
import Switch from "@/components/Switch/Switch"

const ItemView = () => {
    const {
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        selectedCategoryItemDataInfo,
        setSelectedSubItem,
        setSelectedSubItemFamily,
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
        itemMultiItem,
        setItemMultiItem,
        itemAgentId,
        setItemAgentId,
        itemActive,
        setItemActive,
    } = useItemView()

    const [currentCatItemView, setCurrentCatItemView] = useState<TCurrentCatItemView>("modifiers")

    useEffect(() => {
        hydrate()

        if (!selectedCategoryItemDataInfo?.is_multi_item) {
            setCurrentCatItemView("modifiers")
        }

        // eslint-disable-next-line
    }, [selectedCategoryItemDataInfo])

    const controller_getBusinessCategoryItemInfo = useRef<boolean>(false)

    useEffect(() => {
        if (controller_getBusinessCategoryItemInfo.current) return
        controller_getBusinessCategoryItemInfo.current = true

        getBusinessCategoryItemInfo()

        // eslint-disable-next-line
    }, [])

    const clearAndReturn = () => {
        setSelectedSubItem(null)
        setSelectedSubItemFamily(null)
        setSelectedCategoryItem(null)
        setIsLoadingUpdateCategoryItem(false)
        setSelectedCategoryItemDataInfo(null)
    }

    const addPrecautionMultiFamilyUpdate = (): boolean => {
        return (
            !itemMultiItem &&
            selectedCategoryItemDataInfo !== null &&
            selectedCategoryItemDataInfo.is_multi_item
        )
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
                            <div className="w-full flex gap-2 items-center">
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
                                    value={itemAgentId}
                                    setValue={setItemAgentId}
                                    id="edit-agent-id-category-item"
                                    label="Identificador"
                                    name="category-item-agent-id"
                                    maxLength={254}
                                    className={styles.input_wrapper}
                                />
                            </div>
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
                    <div className="flex w-full items-center justify-between h-[35px]">
                        <div className="flex gap-10 items-center">
                            <div className="text-[.9rem] flex gap-2 items-center">
                                ¿Activo?
                                <Switch
                                    value={itemActive}
                                    setValue={() => {
                                        setItemActive((prev) => !prev)
                                    }}
                                />
                            </div>
                            <div className="text-[.9rem] flex gap-2 items-center">
                                ¿Es multi-item?
                                <Switch
                                    value={itemMultiItem}
                                    setValue={() => {
                                        setItemMultiItem((prev) => !prev)
                                    }}
                                />
                                <span className="text-slate-400 text-[.8rem]">
                                    * Ideal para combos
                                </span>
                            </div>
                        </div>
                        <Button
                            type="primary"
                            disabled={isUpdateBtnDisabled()}
                            btnType="submit"
                            size="sm"
                            isLoading={isLoadingUpdateCategoryItem}
                            className="h-[34px] w-[90px]"
                        >
                            Actualizar
                        </Button>
                    </div>
                    {addPrecautionMultiFamilyUpdate() && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">
                                Se borrarán todos los sub-items, ¿estás seguro?
                            </div>
                        </div>
                    )}
                </form>
            )}
            {!isLoading &&
                selectedCategoryItemDataInfo !== null &&
                selectedCategoryItemDataInfo.is_multi_item && (
                    <div className={styles.wrapper_selection}>
                        <Button
                            onClick={() => {
                                setCurrentCatItemView("modifiers")
                                setSelectedSubItem(null)
                                setSelectedSubItemFamily(null)
                            }}
                            type="outline"
                            size="sm"
                            className={`${styles.rounded_btn} ${currentCatItemView === "modifiers" && styles.selected}`}
                        >
                            Modificadores
                        </Button>
                        <Button
                            onClick={() => {
                                setCurrentCatItemView("multi-items")
                            }}
                            type="outline"
                            size="sm"
                            className={`${styles.rounded_btn} ${currentCatItemView === "multi-items" && styles.selected}`}
                        >
                            Multi-items
                        </Button>
                    </div>
                )}
            <div
                className={`${styles.wrapper_container} ${selectedCategoryItemDataInfo?.is_multi_item && styles.wrapper_container_less_height}`}
            >
                {isLoading && <ItemViewSkeleton />}
                {!isLoading && selectedCategoryItemDataInfo !== null && (
                    <>
                        {currentCatItemView === "modifiers" && (
                            <CompleteModifiers value={selectedCategoryItemDataInfo} />
                        )}
                        {currentCatItemView === "multi-items" && <MultiItems />}
                    </>
                )}
            </div>
        </div>
    )
}

export default ItemView
