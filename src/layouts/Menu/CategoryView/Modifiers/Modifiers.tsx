import PlusIcon from "@/components/Icons/plus"
import Button from "@/components/Button/Button"
import styles from "./Modifiers.module.css"
import EyeIcon from "@/components/Icons/eye"
import Table, { IColumn } from "@/components/Table/Table"
import { ICategory, ICategoryModifierReduced } from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement, useContext } from "react"
import { MenuContext } from "../../Menu.context"

interface ViewComponentProps {
    onClick: () => any
}

interface IsRequiredComponentProps {
    required: boolean
}

interface IModifiersItemsTable
    extends Omit<
        ICategoryModifierReduced,
        "cat" | "required" | "min_select" | "max_select" | "agent_id"
    > {
    min_select: string
    max_select: string
    required: {
        Component: ({}: IsRequiredComponentProps) => ReactElement
        props: IsRequiredComponentProps
    }
    view: {
        Component: ({}: ViewComponentProps) => ReactElement
        props: ViewComponentProps
    }
}

const categoryModifiersTableColumns: IColumn<IModifiersItemsTable>[] = [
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
        name: "",
        sizePx: 35,
        dataType: "component",
        key: "view",
    },
]

interface Props {
    value: ICategory
}

const Modifiers = ({ value }: Props) => {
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

    const IsRequiredComponent = ({ required }: IsRequiredComponentProps): ReactElement => {
        return (
            <div
                className={`py-[2px] px-4 rounded-full ${required ? "bg-emerald-600" : "bg-slate-600"} text-[.8rem]`}
            >
                {required ? "Sí" : "No"}
            </div>
        )
    }

    const {
        setIsNewCategoryModifierModalOpen,
        setSelectedCategoryItem,
        setSelectedCategoryItemDataInfo,
        setSelectedCategoryModifier,
    } = useContext(MenuContext)

    const selectCategoryModifier = (item: ICategoryModifierReduced): void => {
        setSelectedCategoryItem(null)
        setSelectedCategoryItemDataInfo(null)

        setSelectedCategoryModifier(item)
    }

    const parseData = (): IModifiersItemsTable[] => {
        const parsed: IModifiersItemsTable[] = []

        for (
            let i = 0;
            i <
            value.modifiers.sort((a: ICategoryModifierReduced, b: ICategoryModifierReduced) => {
                if (a.cat < b.cat) return 1
                if (a.cat > b.cat) return -1
                return 0
            }).length;
            i++
        ) {
            parsed.push({
                uid: value.modifiers[i].agent_id,
                required: {
                    Component: IsRequiredComponent,
                    props: {
                        required: value.modifiers[i].required,
                    },
                },
                name: value.modifiers[i].name,
                min_select: `${value.modifiers[i].min_select.toString()}`,
                max_select: `${value.modifiers[i].max_select.toString()}`,
                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {
                            selectCategoryModifier(value.modifiers[i])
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
                            setIsNewCategoryModifierModalOpen(true)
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
                <Table<IModifiersItemsTable>
                    id={`table-category-modifiers-menu-${value.uid}`}
                    rows={parseData()}
                    columns={categoryModifiersTableColumns}
                    isLoading={false}
                />
            </div>
        </div>
    )
}

export default Modifiers
