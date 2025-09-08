import { CSSProperties, useEffect, useState } from "react"
import styles from "./Table.module.css"
import TableSkeleton from "./Table.skeleton"

export interface IColumn<T> {
    name: string
    sizePx: "flex" | number
    minSizePx?: null | number
    dataType: "uid" | "string" | "number" | "boolean" | "list" | "component"
    key: keyof T
}

interface Props<T> {
    rows: T[]
    columns: IColumn<T>[]
    id: string
    isLoading?: boolean
    classNameIfHide?: string
}

const Table = <T,>({
    columns,
    rows,
    id,
    isLoading,
    classNameIfHide = "",
}: Props<T>): React.ReactElement => {
    const [canDisplayRows, setCanDisplayRows] = useState<boolean>(false)
    const [_, setToggleRefresh] = useState<boolean>(false)

    const getColumnStyles = (i: number): CSSProperties => {
        if (columns[i].sizePx === "flex")
            return {
                flex: `1 1 0%`,
                minWidth: columns[i].minSizePx !== null ? columns[i].minSizePx : 0,
                paddingLeft: i === 0 ? "10px" : "0",
            }

        return {
            width: `${columns[i].sizePx}px`,
            paddingLeft: i === 0 ? "10px" : "0",
        }
    }

    const getRowStyles = (i: number): CSSProperties => {
        const refColumn = document.querySelector(`#${getColumnId(i)}`)

        if (!refColumn) return {}

        return {
            width: getComputedStyle(refColumn).width,
            paddingLeft: i === 0 ? "10px" : "0",
        }
    }

    const getColumnId = (i: number): string => {
        return `table-${id}-column-${i}`
    }

    const updateDisplayRow = (): void => {
        setCanDisplayRows(true)
        setToggleRefresh((prev) => !prev)
    }

    useEffect(updateDisplayRow, [])

    useEffect(() => {
        window.addEventListener("resize", updateDisplayRow)
        return () => {
            window.removeEventListener("resize", updateDisplayRow)
        }
    }, [])

    const getClasses = (col: IColumn<T>): string => {
        let classes = "text-[.9rem] w-fit break-all"

        if (col.dataType === "uid")
            classes += " text-slate-200 bg-slate-800 !text-[.8rem] font-mono py-1 px-3 rounded-md"

        return classes
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.table}>
                <div className={styles.columns}>
                    {columns.map((column: IColumn<T>, index: number) => {
                        return (
                            <div
                                id={getColumnId(index)}
                                key={index}
                                style={getColumnStyles(index)}
                                className={styles.column}
                            >
                                {column.name}
                            </div>
                        )
                    })}
                </div>
                {canDisplayRows && (
                    <>
                        {isLoading && <TableSkeleton />}
                        {!isLoading && (
                            <>
                                {rows.length === 0 && (
                                    <div className="w-full flex justify-center text-center mt-4 text-slate-200 text-[.9rem]">
                                        Aún no hay datos
                                    </div>
                                )}
                                <div className={styles.rows}>
                                    {rows.map((row: T, i: number) => {
                                        const keys: (keyof T)[] = columns.map(
                                            (col_v: IColumn<T>) => col_v.key
                                        )

                                        return (
                                            <div
                                                key={i}
                                                className={`${styles.row} ${(row as any)?.hide ? classNameIfHide : ""}`}
                                            >
                                                {keys.map((key: keyof T, j: number) => {
                                                    const value: T[keyof T] = row[key]
                                                    const typeOfValue = columns[j].dataType
                                                    const edit = (row as any).edit
                                                    const view = (row as any).view
                                                    const update = (row as any).update
                                                    const deleteRef = (row as any).delete
                                                    const seen = (row as any).seen
                                                    const is_active = (row as any).is_active
                                                    const required = (row as any).required
                                                    const relation_exception = (row as any)
                                                        .relation_exception
                                                    const items = (row as any).items
                                                    const is_call_finalized = (row as any)
                                                        .is_call_finalized
                                                    const pill = (row as any).pill

                                                    return (
                                                        <div key={j} style={getRowStyles(j)}>
                                                            <div className={getClasses(columns[j])}>
                                                                {typeOfValue === "component" &&
                                                                    key === "delete" && (
                                                                        <>
                                                                            <deleteRef.Component
                                                                                {...deleteRef.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "update" && (
                                                                        <>
                                                                            <update.Component
                                                                                {...update.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "edit" && (
                                                                        <>
                                                                            <edit.Component
                                                                                {...edit.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "is_active" && (
                                                                        <>
                                                                            <is_active.Component
                                                                                {...is_active.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key ===
                                                                        "relation_exception" && (
                                                                        <>
                                                                            <relation_exception.Component
                                                                                {...relation_exception.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "items" && (
                                                                        <>
                                                                            <items.Component
                                                                                {...items.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "required" && (
                                                                        <>
                                                                            <required.Component
                                                                                {...required.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "seen" && (
                                                                        <>
                                                                            <seen.Component
                                                                                {...seen.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "is_call_finalized" && (
                                                                        <>
                                                                            <is_call_finalized.Component
                                                                                {...is_call_finalized.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "view" && (
                                                                        <>
                                                                            <view.Component
                                                                                {...view.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue === "component" &&
                                                                    key === "pill" && (
                                                                        <>
                                                                            <pill.Component
                                                                                {...pill.props}
                                                                            />
                                                                        </>
                                                                    )}
                                                                {typeOfValue !== "component" && (
                                                                    <>{value as any}</>
                                                                )}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )
                                    })}
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default Table
