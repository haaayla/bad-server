import DOMPurify from 'dompurify'
import { createElement, Fragment, ReactNode } from 'react'

const ALLOWED_TAGS = [
    'a',
    'b',
    'br',
    'div',
    'em',
    'i',
    'li',
    'ol',
    'p',
    'span',
    'strong',
    'u',
    'ul',
]

function toReactNode(node: ChildNode): ReactNode {
    if (!(node instanceof Element)) {
        return node.textContent
    }

    const tag = node.tagName.toLowerCase()
    const props =
        tag === 'a'
            ? {
                  href: node.getAttribute('href') ?? undefined,
                  target: '_blank',
                  rel: 'noopener noreferrer',
              }
            : null

    return createElement(
        tag,
        props,
        ...Array.from(node.childNodes, toReactNode)
    )
}

export function renderRichText(html: string): ReactNode {
    const fragment = DOMPurify.sanitize(html, {
        ALLOWED_TAGS,
        ALLOWED_ATTR: ['href'],
        RETURN_DOM_FRAGMENT: true,
    })

    return createElement(
        Fragment,
        null,
        ...Array.from(fragment?.childNodes ?? [], toReactNode)
    )
}
