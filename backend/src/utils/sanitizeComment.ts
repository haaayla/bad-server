import sanitizeHtml from 'sanitize-html'

export default function sanitizeComment(html: string) {
    return sanitizeHtml(html, {
        allowedTags: [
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
        ],
        allowedAttributes: { a: ['href', 'target', 'rel'] },
        allowedSchemes: ['http', 'https', 'mailto'],
        transformTags: {
            a: sanitizeHtml.simpleTransform('a', {
                target: '_blank',
                rel: 'noopener noreferrer',
            }),
        },
    })
}
