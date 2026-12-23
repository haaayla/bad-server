import { AsyncThunk } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from '@store/hooks'
import { AppDispatch, RootState } from '@store/store'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { WebLarekAPI } from '../../../utils/weblarek-api'

interface PaginationResult<_, U> {
    data: U[]
    totalPages: number
    currentPage: number
    limit: number
    nextPage: () => void
    prevPage: () => void
    setPage: (page: number) => void
    setLimit: (limit: number) => void
}

interface ThunkConfig {
    extra: WebLarekAPI
    state: RootState
    dispatch: AppDispatch
}

const usePagination = <T extends { pagination: { totalPages: number } }, U>(
    asyncAction: AsyncThunk<T, Record<string, unknown>, ThunkConfig>,
    selector: (state: RootState) => U[],
    defaultLimit: number
): PaginationResult<T, U> => {
    const dispatch = useDispatch()
    const data = useSelector(selector)
    const [searchParams, setSearchParams] = useSearchParams()
    const [totalPages, setTotalPages] = useState<number>(1)

    const currentPage = Math.min(
        Number(searchParams.get('page')) || 1,
        totalPages
    )

    const limit = Number(searchParams.get('limit')) || defaultLimit

    const dataLength = useRef(data.length)

    useEffect(() => {
        dataLength.current = data.length
    }, [data.length])

    useEffect(() => {
        const params = Object.fromEntries(searchParams.entries())
        dispatch(asyncAction({ ...params, page: currentPage, limit })).then(
            (response) => {
                if (!asyncAction.fulfilled.match(response)) {
                    return
                }
                setTotalPages(response.payload.pagination.totalPages)
                if (dataLength.current === 0 && currentPage > 1) {
                    const firstPage = new URLSearchParams(searchParams)
                    firstPage.set('page', '1')
                    firstPage.set('limit', limit.toString())
                    setSearchParams(firstPage)
                }
            }
        )
    }, [
        asyncAction,
        currentPage,
        dispatch,
        limit,
        searchParams,
        setSearchParams,
    ])

    const updateURL = (newParams: Record<string, number | undefined>) => {
        const updatedParams = new URLSearchParams(searchParams)
        Object.entries(newParams).forEach(([key, value]) => {
            if (value !== undefined) {
                updatedParams.set(key, value.toString())
            } else {
                updatedParams.delete(key)
            }
        })
        setSearchParams(updatedParams)
    }

    const nextPage = () => {
        if (currentPage < totalPages) {
            updateURL({ page: currentPage + 1, limit })
        }
    }

    const prevPage = () => {
        if (currentPage > 1) {
            updateURL({ page: currentPage - 1, limit })
        }
    }

    const setPage = (page: number) => {
        const newPage = Math.max(1, Math.min(page, totalPages))
        updateURL({ page: newPage, limit })
    }

    const setLimit = (newLimit: number) => {
        updateURL({ page: 1, limit: newLimit }) // При изменении лимита возвращаемся на первую страницу
    }

    return {
        data,
        totalPages,
        currentPage,
        limit,
        nextPage,
        prevPage,
        setPage,
        setLimit,
    }
}

export default usePagination
