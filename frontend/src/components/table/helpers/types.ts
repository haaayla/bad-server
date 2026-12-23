export interface Column<T> {
    title: string
    dataIndex: string
    key: string
    extraClassHeaderCell?: string
    extraClassTableCell?: string
    render?: (row: T) => JSX.Element
}
