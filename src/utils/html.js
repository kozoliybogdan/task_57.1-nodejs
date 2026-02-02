export function pageTemplate(title, description) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${title}</title>
</head>
<body>
<h1>${title}</h1>
<p>${description}</p>
</body>
</html>`
}

export function notFoundPage() {
    return pageTemplate('404 Not Found', 'Page Not Found')
}

export function badRequestPage(message = 'Invalid form data') {
    return pageTemplate('400 Bad Request', message)
}

export function payloadTooLargePage(message = 'Payload Too Large') {
    return pageTemplate('413 Payload Too Large', message)
}

export function serverErrorPage() {
    return pageTemplate('500 Internal Server Error', 'Server Error')
}

export function formSubmittedPage(name, email) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Form Submitted</title>
</head>
<body>
<h1>Form Submitted</h1>
<p>Name: ${name}</p>
<p>Email: ${email}</p>
</body>
</html>`
}

export function sendHtml(res, statusCode, html) {
    const body = html || ''
    const contentLength = Buffer.byteLength(body, 'utf8')

    res.statusCode = statusCode
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Content-Length', contentLength)
    res.setHeader('X-Content-Type-Options', 'nosniff')

    res.end(body)
}