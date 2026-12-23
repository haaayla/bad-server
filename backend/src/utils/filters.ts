export interface Range<T> {
    $gte?: T
    $lte?: T
}

export interface OrderFilters {
    status?: string
    totalAmount?: Range<number>
    createdAt?: Range<Date>
    $or?: Record<string, unknown>[]
}

export interface CustomerFilters {
    createdAt?: Range<Date>
    lastOrderDate?: Range<Date>
    totalAmount?: Range<number>
    orderCount?: Range<number>
    $or?: Record<string, unknown>[]
}
