import PlusIcon from "@/components/Icons/plus"
import Button from "@/components/Button/Button"
import styles from "./MultiItems.module.css"
import { MenuContext } from "../../Menu.context"
import { useContext } from "react"
import { ICategoryItemFamilyComplete } from "@/shared/interfaces/menu/menu.interfaces"
import Categories from "../../Items/Categories/Categories"

const MultiItems = () => {
    const { selectedCategoryItemDataInfo, setIsNewFamilyModalOpen } = useContext(MenuContext)

    if (selectedCategoryItemDataInfo === null) return <></>

    return (
        <div className={styles.multi}>
            <div className="w-full flex items-center justify-between mb-4">
                <div className="text-[1.1rem] flex gap-2 items-center text-slate-200">
                    Sub-items
                </div>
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
            </div>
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
                                />
                            </div>
                        )
                    }
                )}
            </div>
        </div>
    )
}

export default MultiItems
