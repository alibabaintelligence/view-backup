import { CSSProperties, useEffect, useState } from "react"
import styles from "./Table.module.css"

interface IColumn {
    name: string
    sizePx: "flex" | number
}

interface Props<T> {
    rows: T[]
    columns: IColumn[]
    id: string
}

const Table = <T,>({ columns, rows, id }: Props<T>): React.ReactElement => {
    const [canDisplayRows, setCanDisplayRows] = useState<boolean>(false)
    const [_, setToggleRefresh] = useState<boolean>(false)

    const getColumnStyles = (i: number): CSSProperties => {
        if (columns[i].sizePx === "flex")
            return {
                flex: `1 1 0%`,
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

    return (
        <div className={styles.wrapper}>
            <div className={styles.table}>
                <div className={styles.columns}>
                    {columns.map((column: IColumn, index: number) => {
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
                        {rows.length === 0 && (
                            <div className="w-full flex justify-center text-center mt-4 text-slate-200">
                                Aún no hay datos
                            </div>
                        )}
                        <div className={styles.rows}>
                            {rows.map((row: T, i: number) => {
                                const keys: string[] = Object.keys(row as object)
                                return (
                                    <div key={i} className={styles.row}>
                                        {keys.map((key: string, j: number) => {
                                            const value: T[keyof T] = row[key as keyof T]

                                            return (
                                                <div key={j} style={getRowStyles(j)}>
                                                    {value as any}
                                                </div>
                                            )
                                        })}
                                    </div>
                                )
                            })}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Table
