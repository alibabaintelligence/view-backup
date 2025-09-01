import CircleExclamationIcon from "@/components/Icons/circle-exclamation"
import TrashIcon from "@/components/Icons/xmark"
import styles from "./LinkSubItem.module.css"
import PopUp from "@/components/PopUp/PopUp"
import { useContext, useState } from "react"
import DropDownSearch, { IValue } from "@/components/DropdownSearch/DropdownSearch"
import { MenuContext } from "../../Menu.context"
import { useNewFamilyModal } from "./useLinkSubItem"
import Button from "@/components/Button/Button"
import { ICategorySubItemComplete } from "@/shared/interfaces/menu/menu.interfaces"

const LinkSubItemModal = () => {
    const {
        isLinkItemToFamilyModalOpen,
        setIsLinkItemToFamilyModalOpen,
        businessMenu,
        refEditFamily,
        selectedCategoryItemDataInfo,
    } = useContext(MenuContext)

    const [selection, setSelection] = useState<string>("")
    const [myNewItems, setMyNewItems] = useState<IValue[]>([])

    const { isLoadingAddNewItem, setIsLoadingAddNewItem, onError, setOnError, linkItem } =
        useNewFamilyModal()

    const getParsedItems = (): IValue[] => {
        const pv: IValue[] = []

        for (let i = 0; i < businessMenu.length; i++) {
            for (let j = 0; j < businessMenu[i].items.length; j++) {
                const item = businessMenu[i].items[j]
                let founded = false

                for (let k = 0; k < myNewItems.length; k++) {
                    if (myNewItems[k].key === item.uid) {
                        founded = true
                        break
                    }
                }

                if (founded) {
                    continue
                }

                const currItems: ICategorySubItemComplete[] = refEditFamily.current?.items
                    ? refEditFamily.current?.items
                    : []
                for (let k = 0; k < currItems.length; k++) {
                    if (currItems[k].uid === item.uid) {
                        founded = true
                        break
                    }
                }

                if (founded) {
                    continue
                }

                if (selectedCategoryItemDataInfo?.uid === item.uid) continue

                pv.push({
                    key: item.uid,
                    value: item.name,
                })
            }
        }

        return pv
    }

    const clear = (): void => {
        setIsLoadingAddNewItem(false)
        setOnError(null)
        refEditFamily.current = null
        setSelection("")
        setMyNewItems([])
    }

    return (
        <PopUp
            clear={clear}
            isOpen={isLinkItemToFamilyModalOpen}
            setIsOpen={setIsLinkItemToFamilyModalOpen}
        >
            <div className="flex flex-col gap-4 min-w-[400px] max-w-[400px]">
                <div className="text-[1.2rem] mb-[5px]">
                    Enlazar a {refEditFamily.current?.name}
                </div>
                <div className="flex flex-col gap-4">
                    <div className="w-full">
                        <DropDownSearch
                            selectedValueKey={selection}
                            list={getParsedItems()}
                            placeholderBtn="Nombre del platillo"
                            value={null}
                            setValue={(val: IValue) => {
                                setMyNewItems((prev) => [val, ...prev])
                            }}
                            placeholderFilter="Busca por nombre"
                        />
                    </div>
                    <div className={styles.items}>
                        <div>Platillos:</div>
                        {myNewItems.length === 0 && (
                            <div className="w-full text-center text-[.9rem] text-slate-400">
                                Sin platillos elegidos
                            </div>
                        )}
                        {myNewItems.map((value: IValue, index: number) => {
                            return (
                                <div key={index} className={styles.item}>
                                    {value.value}
                                    <button
                                        onClick={() => {
                                            setMyNewItems((prev) => [
                                                ...prev.slice(0, index),
                                                ...prev.slice(index + 1, prev.length),
                                            ])
                                        }}
                                        className="bg-base-200-active hover:bg-base-500 transition-colors flex items-center justify-center rounded-md w-[25px] h-[25px]"
                                    >
                                        <TrashIcon className="w-[60%] h-[60%] fill-slate-400" />
                                    </button>
                                </div>
                            )
                        })}
                    </div>

                    {onError !== null && (
                        <div className={styles.error}>
                            <CircleExclamationIcon width="15" height="15" type="error" />
                            <div className="!w-[calc(100%-10px-10px)] text-[14px]">{onError}</div>
                        </div>
                    )}
                    <Button
                        className="ml-auto mt-4 w-[170px]"
                        isLoading={isLoadingAddNewItem}
                        btnType="submit"
                        type="primary"
                        onClick={() => {
                            linkItem(myNewItems)
                        }}
                        disabled={myNewItems.length === 0}
                    >
                        Enlazar platillo{myNewItems.length !== 1 && "s"}
                    </Button>
                </div>
            </div>
        </PopUp>
    )
}

export default LinkSubItemModal
