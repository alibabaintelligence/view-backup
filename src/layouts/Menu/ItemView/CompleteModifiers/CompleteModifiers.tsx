import styles from "./CompleteModifiers.module.css"
import EyeIcon from "@/components/Icons/eye"
import PenIcon from "@/components/Icons/pen"
import TrashIcon from "@/components/Icons/xmark"
import ReloadIcon from "@/components/Icons/repeat"
import PlusIcon from "@/components/Icons/plus"
import CheckIcon from "@/components/Icons/check"
import Table, { IColumn } from "@/components/Table/Table"
import {
    ICategory,
    ICategoryItemComplete,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategoryModifierReduced,
    ICategorySubItemComplete,
    TModExceptionRelation,
} from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement, useContext } from "react"
import { MenuContext } from "../../Menu.context"
import Button, { ButtonLoader } from "@/components/Button/Button"
import { useCompleteModifiers } from "./useCompleteModifiers"

interface ViewComponentProps {
    onClick: () => any
    hide: boolean
}
interface EditComponentProps {
    onClick: () => any
    hide: boolean
}
interface DeleteComponentProps {
    onClick: () => any
    isLoading: boolean
    hide: boolean
}

interface IsRequiredComponentProps {
    required: boolean
}
interface RelationExceptionProps {
    relation_exception: TModExceptionRelation | null
}
interface ModItemsProps {
    items: ICategoryModifierItemComplete[] | null
    mod: ICategoryModifierComplete
    hide: boolean
}

interface ICompleteModifiersItemsTable
    extends Omit<
        ICategoryModifierComplete,
        | "cat"
        | "required"
        | "min_select"
        | "max_select"
        | "relation_exception"
        | "items"
        | "agent_id"
    > {
    min_select: string
    max_select: string
    required: {
        Component: ({}: IsRequiredComponentProps) => ReactElement
        props: IsRequiredComponentProps
    }
    relation_exception: {
        Component: ({}: RelationExceptionProps) => ReactElement
        props: RelationExceptionProps
    }
    items: {
        Component: ({}: ModItemsProps) => ReactElement
        props: ModItemsProps
    }
    view: {
        Component: ({}: ViewComponentProps) => ReactElement
        props: ViewComponentProps
    }
    edit: {
        Component: ({}: EditComponentProps) => ReactElement
        props: EditComponentProps
    }
    delete: {
        Component: ({}: DeleteComponentProps) => ReactElement
        props: DeleteComponentProps
    }
    hide: boolean
}

const categoryModifiersTableColumns: IColumn<ICompleteModifiersItemsTable>[] = [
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
        name: "¿Requerido?",
        sizePx: 130,
        dataType: "component",
        key: "required",
    },
    {
        name: "Mínimo",
        sizePx: 100,
        dataType: "string",
        key: "min_select",
    },
    {
        name: "Máximo",
        sizePx: 100,
        dataType: "string",
        key: "max_select",
    },
    {
        name: "Relación",
        sizePx: 130,
        dataType: "component",
        key: "relation_exception",
    },
    {
        name: "Opciones",
        sizePx: 300,
        dataType: "component",
        key: "items",
    },
    {
        name: "",
        sizePx: 35,
        dataType: "component",
        key: "view",
    },
    {
        name: "",
        sizePx: 35,
        dataType: "component",
        key: "edit",
    },
    {
        name: "",
        sizePx: 35,
        dataType: "component",
        key: "delete",
    },
]

interface Props {
    value: ICategoryItemComplete | ICategorySubItemComplete
}

const CompleteModifiers = ({ value }: Props) => {
    const {
        setIsNewExclusiveModifierModalOpen,
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        setSelectedCategoryModifier,
        setIsEditExclusiveModifierModalOpen,
        refEditExclusiveModifier,
        refEditCategoryModifierItem,
        setisEditExclusiveModifierItemModalOpen,
        setSelectedCategory,

        selectedSubItem,
        businessMenu,
        setSelectedSubItem,
        setSelectedSubItemFamily,
    } = useContext(MenuContext)

    const {
        toggleExclusiveModifier,
        isLoadingToggle,
        isLoadingToggleItem,
        toggleExclusiveModifierItem,
    } = useCompleteModifiers()

    const ViewComponent = ({ onClick, hide }: ViewComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-base-200 ${hide && "cursor-not-allowed !bg-base-200"} hover:bg-base-200-active transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <EyeIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }

    const DeleteComponent = ({ onClick, isLoading, hide }: DeleteComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                attr-css={hide ? "no-hide" : ""}
                className={`${hide ? "bg-emerald-600 hover:bg-emerald-500" : "bg-red-600 hover:bg-red-500"} transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                {isLoading && <ButtonLoader type="primary" size="sm" />}
                {!isLoading && (
                    <>
                        {hide && (
                            <ReloadIcon width="17.5px" height="17.5px" className={styles.eye} />
                        )}
                        {!hide && (
                            <TrashIcon width="17.5px" height="17.5px" className={styles.eye} />
                        )}
                    </>
                )}
            </button>
        )
    }

    const EditComponent = ({ onClick, hide }: EditComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-indigo-800 ${hide && "cursor-not-allowed !bg-base-200"} hover:bg-indigo-700 transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <PenIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }

    const IsRequiredComponent = ({ required }: IsRequiredComponentProps): ReactElement => {
        return (
            <div
                className={`py-[2px] px-4 rounded-full ${required ? "bg-emerald-600" : "bg-slate-600"} text-[.8rem]`}
            >
                {required ? "Sí" : "No"}
            </div>
        )
    }

    const RelationExceptionComponent = ({
        relation_exception,
    }: RelationExceptionProps): ReactElement => {
        const getColor = (): string => {
            if (relation_exception === null) return "bg-blue-900"
            if (relation_exception === "include") return "bg-emerald-900"
            if (relation_exception === "modify") return "bg-pink-900"
            if (relation_exception === "exclude") return "bg-base-200"
            return ""
        }

        return (
            <div className={`py-[2px] px-4 rounded-full ${getColor()} text-[.8rem]`}>
                {relation_exception === null && "Categoría"}
                {relation_exception === "include" && "Exclusivo"}
                {relation_exception === "modify" && "Editado"}
                {relation_exception === "exclude" && "Excluido"}
            </div>
        )
    }

    const ItemsComponent = ({ items, hide, mod }: ModItemsProps): ReactElement => {
        const toggleItem = (it: ICategoryModifierItemComplete): void => {
            if (hide) return
            toggleExclusiveModifierItem(mod, it)
        }

        const amISelected = (v: ICategoryModifierItemComplete): boolean => {
            if (v.condition === null) return true
            return v.condition === "modify"
        }

        return (
            <div className={`py-[2px] px-4 rounded-full text-[.9rem] flex flex-col gap-1`}>
                {items === null && "---"}
                {items?.length === 0 && "---"}
                {items !== null &&
                    items.length > 0 &&
                    items.map((value: ICategoryModifierItemComplete, index: number) => {
                        const isLoading = isLoadingToggleItem === value.uid

                        return (
                            <div
                                key={index}
                                className={`flex items-center gap-2 ${!amISelected(value) && "line-through"}`}
                            >
                                <button
                                    onClick={() => {
                                        toggleItem(value)
                                    }}
                                    className={`w-[14.5px] h-[14.5px] ${hide && "cursor-not-allowed !bg-base-200"} ${amISelected(value) ? "bg-blue-500 hover:bg-blue-700" : "bg-base-200-hover hover:bg-slate-600"} rounded-sm flex justify-center items-center`}
                                >
                                    {isLoading && (
                                        <div className="scale-[.8]">
                                            <ButtonLoader type="primary" size="sm" />
                                        </div>
                                    )}
                                    {!isLoading && amISelected(value) && (
                                        <CheckIcon className="w-[12px] h-[12px] fill-white" />
                                    )}
                                </button>
                                {value.name} -
                                <span className="text-slate-400 text-[.85rem] ml-[-3px] flex items-center gap-2">
                                    <span
                                        className={`${value.condition === "modify" && "bg-indigo-600 px-1 flex items-center rounded-md text-white"}`}
                                    >
                                        ${value.price.toLocaleString("en-us")}
                                    </span>
                                    {amISelected(value) && (
                                        <button
                                            onClick={() => {
                                                setisEditExclusiveModifierItemModalOpen(true)
                                                refEditCategoryModifierItem.current = value
                                            }}
                                            className={`bg-sky-800 ${hide && "cursor-not-allowed !bg-base-200"} hover:bg-sky-700 transition-colors h-[15px] w-[15px] rounded-sm flex justify-center items-center`}
                                        >
                                            <PenIcon
                                                width="10px"
                                                height="10px"
                                                className={styles.eye}
                                            />
                                        </button>
                                    )}
                                </span>
                            </div>
                        )
                    })}
            </div>
        )
    }

    const selectCategoryModifier = (item: ICategoryModifierReduced): void => {
        setSelectedCategoryItem(null)
        setSelectedSubItem(null)
        setSelectedSubItemFamily(null)
        setSelectedCategoryItemDataInfo(null)
        setSelectedCategoryModifier(item)
    }

    const getCategoryWithItemId = (id: string): ICategory | null => {
        for (let i = 0; i < businessMenu.length; i++) {
            const c: ICategory = businessMenu[i]
            for (let j = 0; j < c.items.length; j++) {
                if (c.items[j].uid === id) {
                    return c
                }
            }
        }
        return null
    }

    const parseData = (): ICompleteModifiersItemsTable[] => {
        const parsed: ICompleteModifiersItemsTable[] = []
        if (value.modifiers === null) return []

        const modifiers: ICategoryModifierComplete[] = value.modifiers

        for (
            let i = 0;
            i <
            modifiers.sort((a: ICategoryModifierComplete, b: ICategoryModifierComplete) => {
                if (a.relation_exception === "exclude" && b.relation_exception !== "exclude")
                    return 1
                if (a.relation_exception !== "exclude" && b.relation_exception === "exclude")
                    return -1

                if (a.cat < b.cat) return 1
                if (a.cat > b.cat) return -1
                return 0
            }).length;
            i++
        ) {
            parsed.push({
                hide: modifiers[i].relation_exception === "exclude",
                uid: modifiers[i].agent_id,
                name: modifiers[i].name,
                required: {
                    Component: IsRequiredComponent,
                    props: {
                        required: modifiers[i].required,
                    },
                },
                relation_exception: {
                    Component: RelationExceptionComponent,
                    props: {
                        relation_exception: modifiers[i].relation_exception,
                    },
                },
                items: {
                    Component: ItemsComponent,
                    props: {
                        items: modifiers[i].items,
                        hide: modifiers[i].relation_exception === "exclude",
                        mod: modifiers[i],
                    },
                },
                min_select: `${modifiers[i].min_select.toString()}`,
                max_select: `${modifiers[i].max_select.toString()}`,
                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {
                            if (modifiers[i].relation_exception === "exclude") return

                            selectCategoryModifier(modifiers[i])

                            if (selectedSubItem !== null) {
                                const rc = getCategoryWithItemId(selectedSubItem.uid)
                                setSelectedCategory(rc)
                            }
                        },
                        hide: modifiers[i].relation_exception === "exclude",
                    },
                },
                edit: {
                    Component: EditComponent,
                    props: {
                        onClick: () => {
                            if (modifiers[i].relation_exception === "exclude") return

                            setIsEditExclusiveModifierModalOpen(true)
                            refEditExclusiveModifier.current = modifiers[i]
                        },
                        hide: modifiers[i].relation_exception === "exclude",
                    },
                },
                delete: {
                    Component: DeleteComponent,
                    props: {
                        onClick: () => {
                            toggleExclusiveModifier(modifiers[i])
                        },
                        isLoading: isLoadingToggle === modifiers[i].uid,
                        hide: modifiers[i].relation_exception === "exclude",
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className={styles.category}>
            <div className="w-full flex items-center justify-between mb-4">
                <div className="text-[1.1rem] flex gap-2 items-center text-slate-200">
                    Modificadores
                </div>
                <div>
                    <Button
                        onClick={() => {
                            setIsNewExclusiveModifierModalOpen(true)
                        }}
                        type="outline"
                        size="sm"
                        className={styles.btn_icon}
                    >
                        <PlusIcon width="12.5px" height="12.5px" className="fill-slate-200" />
                        Añadir modificador
                    </Button>
                </div>
            </div>
            <div>
                <Table<ICompleteModifiersItemsTable>
                    id={`table-category-complete-modifiers-menu-${value.uid}`}
                    rows={parseData()}
                    columns={categoryModifiersTableColumns}
                    isLoading={false}
                    classNameIfHide={styles.classNameIfHide}
                />
            </div>
        </div>
    )
}

export default CompleteModifiers
