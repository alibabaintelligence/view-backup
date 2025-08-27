import styles from "./CompleteModifiers.module.css"
import EyeIcon from "@/components/Icons/eye"
import PenIcon from "@/components/Icons/pen"
import PlusIcon from "@/components/Icons/plus"
import CheckIcon from "@/components/Icons/check"
import Table, { IColumn } from "@/components/Table/Table"
import {
    ICategoryItemComplete,
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
    ICategoryModifierReduced,
    TModExceptionRelation,
} from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement, useContext } from "react"
import { MenuContext } from "../../Menu.context"
import Button from "@/components/Button/Button"

interface ViewComponentProps {
    onClick: () => any
}
interface EditComponentProps {
    onClick: () => any
}

interface IsRequiredComponentProps {
    required: boolean
}
interface RelationExceptionProps {
    relation_exception: TModExceptionRelation | null
}
interface ModItemsProps {
    items: ICategoryModifierItemComplete[] | null
}

interface ICompleteModifiersItemsTable
    extends Omit<
        ICategoryModifierComplete,
        "cat" | "required" | "min_select" | "max_select" | "relation_exception" | "items"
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
        sizePx: 130,
        dataType: "string",
        key: "min_select",
    },
    {
        name: "Máximo",
        sizePx: 130,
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
]

interface Props {
    value: ICategoryItemComplete
}

const CompleteModifiers = ({ value }: Props) => {
    const {
        setIsNewExclusiveModifierModalOpen,
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        setSelectedCategoryModifier,
        setIsEditExclusiveModifierModalOpen,
        refEditExclusiveModifier,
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

    const EditComponent = ({ onClick }: EditComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-base-200 hover:bg-base-200-active transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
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
            return ""
        }

        return (
            <div className={`py-[2px] px-4 rounded-full ${getColor()} text-[.8rem]`}>
                {relation_exception === null && "Categoría"}
                {relation_exception === "include" && "Exclusivo"}
                {relation_exception === "modify" && "Editado"}
            </div>
        )
    }

    const ItemsComponent = ({ items }: ModItemsProps): ReactElement => {
        const toggleItem = (): void => {}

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
                        return (
                            <div key={index} className="flex items-center gap-2">
                                <button
                                    onClick={toggleItem}
                                    className={`w-[14.5px] h-[14.5px] ${amISelected(value) ? "bg-blue-500 hover:bg-blue-700" : "bg-base-200-hover hover:bg-slate-600"} rounded-sm flex justify-center items-center`}
                                >
                                    {amISelected(value) && (
                                        <CheckIcon className="w-[12px] h-[12px] fill-white" />
                                    )}
                                </button>
                                {value.name} -{" "}
                                <span className="text-slate-400 text-[.85rem]">
                                    ${value.price.toLocaleString("en-us")}
                                </span>
                            </div>
                        )
                    })}
            </div>
        )
    }

    const selectCategoryModifier = (item: ICategoryModifierReduced): void => {
        setSelectedCategoryItem(null)
        setSelectedCategoryItemDataInfo(null)
        setSelectedCategoryModifier(item)
    }

    const parseData = (): ICompleteModifiersItemsTable[] => {
        const parsed: ICompleteModifiersItemsTable[] = []
        if (value.modifiers === null) return []

        const modifiers: ICategoryModifierComplete[] = value.modifiers

        for (
            let i = 0;
            i <
            modifiers.sort((a: ICategoryModifierComplete, b: ICategoryModifierReduced) => {
                if (a.cat < b.cat) return 1
                if (a.cat > b.cat) return -1
                return 0
            }).length;
            i++
        ) {
            parsed.push({
                uid: modifiers[i].uid,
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
                    },
                },
                min_select: `${modifiers[i].min_select.toString()}`,
                max_select: `${modifiers[i].max_select.toString()}`,

                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {
                            selectCategoryModifier(modifiers[i])
                        },
                    },
                },
                edit: {
                    Component: EditComponent,
                    props: {
                        onClick: () => {
                            setIsEditExclusiveModifierModalOpen(true)
                            refEditExclusiveModifier.current = modifiers[i]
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
                />
            </div>
        </div>
    )
}

export default CompleteModifiers
