import express from 'express'

export default function serveStatic(baseDir: string) {
    return express.static(baseDir, {
        index: false,
        redirect: false,
        maxAge: '1d',
        setHeaders: (res) => {
            res.setHeader(
                'Content-Security-Policy',
                "default-src 'none'; style-src 'unsafe-inline'; sandbox"
            )
            res.setHeader('X-Content-Type-Options', 'nosniff')
        },
    })
}
