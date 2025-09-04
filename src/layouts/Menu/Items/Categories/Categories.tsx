import PlusIcon from "@/components/Icons/plus"
import TrashIcon from "@/components/Icons/xmark"
import PenIcon from "@/components/Icons/pen"
import Button, { ButtonLoader } from "@/components/Button/Button"
import styles from "./Categories.module.css"
import EyeIcon from "@/components/Icons/eye"
import Table, { IColumn } from "@/components/Table/Table"
import {
    ICategory,
    ICategoryItemFamilyComplete,
    ICategoryItemReduced,
    ICategorySubItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement, useContext } from "react"
import { MenuContext } from "../../Menu.context"
import { useCategories } from "./useCategories"

interface ViewComponentProps {
    onClick: () => any
}

interface IsActiveComponentProps {
    is_active: boolean
    uid: string
}

interface ICategoriesItemsTable
    extends Omit<ICategoryItemReduced, "cat" | "is_active" | "price" | "agent_id"> {
    price: string
    is_active: {
        Component: ({}: IsActiveComponentProps) => ReactElement
        props: IsActiveComponentProps
    }
    view: {
        Component: ({}: ViewComponentProps) => ReactElement
        props: ViewComponentProps
    }
}

const categoryItemsTableColumns: IColumn<ICategoriesItemsTable>[] = [
    {
        name: "ID",
        sizePx: 330,
        dataType: "uid",
        key: "uid",
    },
    {
        name: "Nombre",
        sizePx: "flex",
        dataType: "string",
        minSizePx: 190,
        key: "name",
    },
    {
        name: "¿Activa?",
        sizePx: 130,
        dataType: "component",
        key: "is_active",
    },
    {
        name: "Precio",
        sizePx: 130,
        dataType: "string",
        key: "price",
    },
    {
        name: "",
        sizePx: 35,
        dataType: "component",
        key: "view",
    },
]

interface Props {
    value: ICategory | ICategoryItemFamilyComplete
    kind?: "category" | "family"
    isInfoView?: boolean

    callbackUpdateActive: (uid: string, status: boolean) => void
}

const Categories = ({
    value,
    isInfoView = false,
    kind = "category",
    callbackUpdateActive,
}: Props) => {
    const {
        setIsNewCategoryItemModalOpen,
        refNewCategoryItemTocategoryUid,
        setSelectedCategory,
        setSelectedCategoryItem,
        setSelectedCategoryModifier,
        setSelectedCategoryModifierDataInfo,

        openModalDeleteAny,

        setIsEditFamilyModalOpen,
        refEditFamily,
        setIsLinkItemToFamilyModalOpen,
        setSelectedSubItem,
        setSelectedSubItemFamily,
    } = useContext(MenuContext)

    const ViewComponent = ({ onClick }: ViewComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-base-200 hover:bg-base-200-active transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <EyeIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }

    const IsActiveComponent = ({ is_active, uid }: IsActiveComponentProps): ReactElement => {
        const { updateActiveCategoryItem, isLoading } = useCategories()

        const callback = (): void => {
            callbackUpdateActive(uid, !is_active)
        }

        return (
            <button
                onClick={() => {
                    updateActiveCategoryItem(uid, !is_active, callback)
                }}
                className={`py-[2px] flex justify-center h-[23px] w-[50px] px-4 rounded-full ${is_active ? "bg-emerald-600 hover:bg-emerald-700" : "bg-slate-600 hover:bg-slate-700"} text-[.8rem]`}
            >
                {isLoading ? (
                    <div className="scale-[.7]">
                        <ButtonLoader size="md" type="primary" />
                    </div>
                ) : (
                    <>{is_active ? "Sí" : "No"}</>
                )}
            </button>
        )
    }

    const selectCategoryItem = (item: ICategoryItemReduced | ICategorySubItemComplete): void => {
        if (kind === "category") {
            setSelectedCategory(value as ICategory)
            setSelectedCategoryItem(item as ICategoryItemReduced)
            setSelectedCategoryModifier(null)
            setSelectedCategoryModifierDataInfo(null)
        }
        if (kind === "family") {
            setSelectedSubItem(item as ICategorySubItemComplete)
            setSelectedSubItemFamily(value as ICategoryItemFamilyComplete)
        }
    }

    const parseData = (): ICategoriesItemsTable[] => {
        const parsed: ICategoriesItemsTable[] = []

        for (
            let i = 0;
            i <
            value.items.sort((a: ICategoryItemReduced, b: ICategoryItemReduced) => {
                if (a.cat < b.cat) return 1
                if (a.cat > b.cat) return -1
                return 0
            }).length;
            i++
        ) {
            parsed.push({
                uid: value.items[i].agent_id,
                is_active: {
                    Component: IsActiveComponent,
                    props: {
                        is_active: value.items[i].is_active,
                        uid: value.items[i].uid,
                    },
                },
                name: value.items[i].name,
                price: `$${value.items[i].price.toLocaleString("en-us").toString()}`,
                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {
                            selectCategoryItem(value.items[i])
                        },
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className={styles.category}>
            <div className="w-full flex items-center justify-between mb-4">
                <div
                    className={`${kind === "category" ? "text-[1.1rem]" : "text-[.9rem]"} flex gap-2 items-center text-slate-200`}
                >
                    {!isInfoView && (
                        <>
                            {value.name}
                            <button
                                onClick={() => {
                                    if (kind === "category") {
                                        setSelectedCategory(value as ICategory)
                                    }
                                    if (kind === "family") {
                                        setIsEditFamilyModalOpen(true)
                                        refEditFamily.current = value as ICategoryItemFamilyComplete
                                    }
                                }}
                                className="hover:bg-base-200-active bg-base-200 items-center justify-center p-[6px] flex rounded"
                            >
                                <PenIcon
                                    width="12.5px"
                                    height="12.5px"
                                    className="fill-indigo-300"
                                />
                            </button>
                            {kind === "family" && (
                                <button
                                    onClick={() => {
                                        openModalDeleteAny({
                                            kind: "family",
                                            name: value.name,
                                            uid: value.uid,
                                        })
                                    }}
                                    className="hover:bg-red-500 bg-red-600 items-center justify-center p-[6px] flex rounded"
                                >
                                    <TrashIcon width="13px" height="13px" className="fill-white" />
                                </button>
                            )}
                        </>
                    )}
                    {isInfoView && "Platillos"}
                </div>
                <div>
                    <Button
                        onClick={() => {
                            if (kind === "category") {
                                setIsNewCategoryItemModalOpen(true)
                                refNewCategoryItemTocategoryUid.current = value.uid
                            }
                            if (kind === "family") {
                                setIsLinkItemToFamilyModalOpen(true)
                                refEditFamily.current = value as ICategoryItemFamilyComplete
                            }
                        }}
                        type="outline"
                        size="sm"
                        className={styles.btn_icon}
                    >
                        <PlusIcon width="12.5px" height="12.5px" className="fill-slate-200" />
                        {kind === "category" ? "Añadir platillo" : "Añadir sub-item"}
                    </Button>
                </div>
            </div>
            <div>
                <Table<ICategoriesItemsTable>
                    id={`table-category-items-menu-${value.uid}`}
                    rows={parseData()}
                    columns={categoryItemsTableColumns}
                    isLoading={false}
                />
            </div>
        </div>
    )
}

export default Categories
