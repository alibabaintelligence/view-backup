import ChevronleftIcon from "@/components/Icons/chevron-left"
import PlusIcon from "@/components/Icons/plus"
import TrashIcon from "@/components/Icons/xmark"
import Button from "@/components/Button/Button"
import styles from "./MultiItems.module.css"
import { MenuContext } from "../../Menu.context"
import { useContext, useEffect } from "react"
import {
    ICategoryItemFamilyComplete,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"
import Categories from "../../Items/Categories/Categories"
import CompleteModifiers from "../CompleteModifiers/CompleteModifiers"
import InputText from "@/components/InputText/Input"
import { useMultiItems } from "./useMultiItems"
import { validateInputPrice } from "@/utils/prices"

const MultiItems = () => {
    const {
        selectedCategoryItemDataInfo,
        setSelectedCategoryItemDataInfo,
        setIsNewFamilyModalOpen,
        selectedSubItem,
        setSelectedSubItem,
        setSelectedSubItemFamily,
        openModalDeleteAny,
    } = useContext(MenuContext)

    const { exceptionPrice, setExceptionPrice, hydrate, editExceptionRecursionPrice, isLoading } =
        useMultiItems()

    const isUpdateBtnDisabled = (): boolean => {
        if (exceptionPrice.trim() === "") return true
        if (exceptionPrice === selectedSubItem?.price.toString()) return true
        return false
    }

    useEffect(() => {
        hydrate()

        // eslint-disable-next-line
    }, [selectedSubItem])

    const callbackUpdateActive = (uid: string, status: boolean) => {
        setSelectedCategoryItemDataInfo((prev) => {
            if (prev === null) return null

            const currmf: ICategoryItemFamilyComplete[] = prev.multi_families || []
            const mf: ICategoryItemFamilyComplete[] = []

            for (let i = 0; i < currmf.length; i++) {
                let items: ICategorySubItemComplete[] = []

                for (let j = 0; j < currmf[i].items.length; j++) {
                    if (currmf[i].items[j].uid !== uid) {
                        items.push(currmf[i].items[j])
                        continue
                    }

                    items.push({
                        ...currmf[i].items[j],
                        is_active: status,
                    })
                }

                mf.push({
                    ...currmf[i],
                    items,
                })
            }

            return {
                ...prev,
                multi_families: mf,
            }
        })
    }

    if (selectedCategoryItemDataInfo === null) return <></>

    return (
        <div className={styles.multi}>
            <div className="w-full flex items-center justify-between mb-4">
                <div className="text-[1.1rem] w-full flex gap-2 items-center text-slate-200">
                    <span
                        className={`${selectedSubItem !== null && "hover:underline cursor-pointer"}`}
                        onClick={() => {
                            setSelectedSubItem(null)
                            setSelectedSubItemFamily(null)
                        }}
                    >
                        Sub-items
                    </span>
                    {selectedSubItem !== null && (
                        <>
                            <span className="flex items-center">
                                <ChevronleftIcon
                                    width="17.5"
                                    height="17.5"
                                    className="fill-slate-300 rotate-180"
                                />
                            </span>
                            <span>{selectedSubItem.name}</span>
                            <div className="ml-auto">
                                <Button
                                    onClick={() => {
                                        openModalDeleteAny({
                                            kind: "recursion_category_item",
                                            uid: selectedCategoryItemDataInfo?.uid || "",
                                            name: selectedSubItem?.name || "",
                                        })
                                    }}
                                    type="primary"
                                    size="sm"
                                    className={styles.btn_icon}
                                >
                                    <TrashIcon className="fill-white w-[15px] h-[15px]" />
                                    Eliminar {selectedSubItem?.name || ""}
                                </Button>
                            </div>
                        </>
                    )}
                </div>
                {selectedSubItem === null && (
                    <div>
                        <Button
                            onClick={() => {
                                setIsNewFamilyModalOpen(true)
                            }}
                            type="outline"
                            size="sm"
                            className={styles.btn_icon}
                        >
                            <PlusIcon width="12.5px" height="12.5px" className="fill-slate-200" />
                            Añadir familia
                        </Button>
                    </div>
                )}
            </div>
            {selectedSubItem !== null && (
                <>
                    <button
                        onClick={() => {
                            setSelectedSubItem(null)
                            setSelectedSubItemFamily(null)
                        }}
                        className="w-fit flex gap-2 items-center rounded-md px-2 hover:bg-base-200-active transition-colors"
                    >
                        <div>
                            <ChevronleftIcon
                                width="12.5"
                                height="12.5"
                                className="fill-slate-200"
                            />
                        </div>
                        <div className="text-slate-200 text-[.8rem]">regresar</div>
                    </button>
                    <div className="text-[1.1rem] flex gap-2 mt-5 items-center text-slate-200">
                        Información
                    </div>
                    <form
                        onSubmit={editExceptionRecursionPrice}
                        className="flex w-full justify-between gap-4 mb-[50px] items-center mt-4"
                    >
                        <div className="flex w-[400px]">
                            <InputText
                                required
                                type="text"
                                value={exceptionPrice}
                                setValue={(np: string) => {
                                    const parsed = validateInputPrice(np)
                                    setExceptionPrice(parsed)
                                }}
                                id="edit-price-category-item-recursion"
                                label="Precio"
                                name="category-item-description"
                                className={styles.input_wrapper}
                            />
                        </div>
                        <Button
                            type="primary"
                            disabled={isUpdateBtnDisabled()}
                            btnType="submit"
                            size="sm"
                            isLoading={isLoading}
                            className="h-[34px] w-[90px]"
                        >
                            Actualizar
                        </Button>
                    </form>
                    <div className="mt-8 w-full">
                        <CompleteModifiers value={selectedSubItem} />
                    </div>
                </>
            )}
            {selectedSubItem === null && (
                <>
                    {selectedCategoryItemDataInfo.multi_families?.length === 0 && (
                        <div className="w-full flex justify-center text-center text-slate-200 text-[.9rem]">
                            Aún no hay datos
                        </div>
                    )}
                    <div className="w-full gap-[60px] flex flex-col pb-[50px]">
                        {(selectedCategoryItemDataInfo.multi_families || []).map(
                            (value: ICategoryItemFamilyComplete, index: number) => {
                                return (
                                    <div key={index}>
                                        <Categories
                                            kind="family"
                                            value={{
                                                ...value,
                                                items: value.items ? value.items : [],
                                            }}
                                            callbackUpdateActive={callbackUpdateActive}
                                        />
                                    </div>
                                )
                            }
                        )}
                    </div>
                </>
            )}
        </div>
    )
}

export default MultiItems
