import styles from "./Categories.module.css"
import EyeIcon from "@/components/Icons/eye"
import Table, { IColumn } from "@/components/Table/Table"
import { ICategory, ICategoryItemReduced } from "@/shared/interfaces/menu/menu.interfaces"
import { ReactElement } from "react"

interface ViewComponentProps {
    onClick: () => any
}

interface IsActiveComponentProps {
    is_active: boolean
}

interface ICategoriesItemsTable extends Omit<ICategoryItemReduced, "cat" | "is_active" | "price"> {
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
        name: "Nombre único",
        sizePx: "flex",
        dataType: "string",
        minSizePx: 190,
        key: "human_id",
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
    value: ICategory
}

const Categories = ({ value }: Props) => {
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

    const IsActiveComponent = ({ is_active }: IsActiveComponentProps): ReactElement => {
        return (
            <div
                className={`py-[2px] px-4 rounded-full ${is_active ? "bg-emerald-600" : "bg-slate-600"} text-[.8rem]`}
            >
                {is_active ? "Sí" : "No"}
            </div>
        )
    }

    const parseData = (): ICategoriesItemsTable[] => {
        const parsed: ICategoriesItemsTable[] = []

        for (let i = 0; i < value.items.length; i++) {
            parsed.push({
                uid: value.items[i].uid,
                is_active: {
                    Component: IsActiveComponent,
                    props: {
                        is_active: value.items[i].is_active,
                    },
                },
                human_id: value.items[i].human_id,
                name: value.items[i].name,
                price: `$${value.items[i].price.toLocaleString("en-us").toString()}`,
                view: {
                    Component: ViewComponent,
                    props: {
                        onClick: () => {},
                    },
                },
            })
        }

        return parsed
    }

    return (
        <div className={styles.category}>
            <div className="text-[1.1rem] mb-4 text-slate-200">{value.name}</div>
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
