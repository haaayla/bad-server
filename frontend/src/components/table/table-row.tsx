import clsx from 'clsx'
import { ReactNode } from 'react'
import { Column } from './helpers/types'
import styles from './table.module.scss'

interface TableRowProps<T> {
    rowData: T
    columnsData: Column<T>[]
}

export default function TableRow<T extends object>({
    columnsData,
    rowData,
}: TableRowProps<T>) {
    return (
        <div className={styles.table__row}>
            {columnsData.map((column) => {
                return (
                    <div
                        key={column.key}
                        className={clsx(
                            styles.table__cell,
                            column.extraClassTableCell &&
                                column.extraClassTableCell
                        )}
                    >
                        {column.render
                            ? column.render(rowData)
                            : (
                                  rowData[column.dataIndex as keyof T] as {
                                      title: ReactNode
                                  }
                              ).title}
                    </div>
                )
            })}
        </div>
    )
}
