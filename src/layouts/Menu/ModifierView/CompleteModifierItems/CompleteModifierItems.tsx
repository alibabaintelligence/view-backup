import Button from "@/components/Button/Button"
import styles from "./CompleteModifierItems.module.css"
import PenIcon from "@/components/Icons/pen"
import TrashIcon from "@/components/Icons/xmark"
import PlusIcon from "@/components/Icons/plus"
import Table, { IColumn } from "@/components/Table/Table"
import {
    ICategoryModifierComplete,
    ICategoryModifierItemComplete,
} from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement, useContext } from "react"
import { MenuContext } from "../../Menu.context"

interface EditComponentProps {
    onClick: () => any
}
interface DeleteComponentProps {
    onClick: () => any
}

interface ICompleteModifierItemsTable
    extends Omit<ICategoryModifierItemComplete, "cat" | "price" | "condition" | "agent_id"> {
    price: string
    edit: {
        Component: ({}: EditComponentProps) => ReactElement
        props: EditComponentProps
    }
    delete: {
        Component: ({}: DeleteComponentProps) => ReactElement
        props: DeleteComponentProps
    }
}

const categoryModifierItemsTableColumns: IColumn<ICompleteModifierItemsTable>[] = [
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
        name: "Precio",
        sizePx: 130,
        dataType: "string",
        key: "price",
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
    value: ICategoryModifierComplete
}

const CompleteModifierItems = ({ value }: Props) => {
    const {
        setIsNewCategoryModifierItemModalOpen,
        openModalDeleteAny,
        refEditCategoryModifierItem,
        setIsEditCategoryModifierItemModalOpen,
    } = useContext(MenuContext)

    const EditComponent = ({ onClick }: EditComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-indigo-800 hover:bg-indigo-700 transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <PenIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }
    const DeleteComponent = ({ onClick }: EditComponentProps): ReactElement => {
        return (
            <button
                onClick={onClick}
                className={`bg-red-600 hover:bg-red-500 transition-colors h-[27.5px] w-[27.5px] rounded-md flex justify-center items-center`}
            >
                <TrashIcon width="15px" height="15px" className={styles.eye} />
            </button>
        )
    }

    const parseData = (): ICompleteModifierItemsTable[] => {
        const parsed: ICompleteModifierItemsTable[] = []
        if (value.items === null) return []

        const items: ICategoryModifierItemComplete[] = value.items

        for (
            let i = 0;
            i <
            items.sort((a: ICategoryModifierItemComplete, b: ICategoryModifierItemComplete) => {
                if (a.cat < b.cat) return 1
                if (a.cat > b.cat) return -1
                return 0
            }).length;
            i++
        ) {
            parsed.push({
                uid: items[i].agent_id,
                name: items[i].name,
                price: `$${items[i].price.toLocaleString("en-us").toString()}`,
                edit: {
                    Component: EditComponent,
                    props: {
                        onClick: () => {
                            setIsEditCategoryModifierItemModalOpen(true)
                            refEditCategoryModifierItem.current = items[i]
                        },
                    },
                },
                delete: {
                    Component: DeleteComponent,
                    props: {
                        onClick: () => {
                            openModalDeleteAny({
                                kind: "modifier_item",
                                uid: items[i].uid,
                                name: items[i].name,
                            })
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
                <div className="text-[1.1rem] flex gap-2 items-center text-slate-200">Opciones</div>
                <div>
                    <Button
                        onClick={() => {
                            setIsNewCategoryModifierItemModalOpen(true)
                        }}
                        type="outline"
                        size="sm"
                        className={styles.btn_icon}
                    >
                        <PlusIcon width="12.5px" height="12.5px" className="fill-slate-200" />
                        Añadir opción
                    </Button>
                </div>
            </div>
            <div>
                <Table<ICompleteModifierItemsTable>
                    id={`table-category-complete-modifier-items-menu-${value.uid}`}
                    rows={parseData()}
                    columns={categoryModifierItemsTableColumns}
                    isLoading={false}
                />
            </div>
        </div>
    )
}

export default CompleteModifierItems
