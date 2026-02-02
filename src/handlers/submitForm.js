import querystring from 'querystring'
import { readRequestBody } from '../utils/requestBody.js'
import {
    sendHtml,
    badRequestPage,
    payloadTooLargePage,
    formSubmittedPage
} from '../utils/html.js'
import { escapeHtml } from '../utils/sanitize.js'

const MAX_BODY_SIZE = 1024 * 1024

export async function handleSubmitForm(req, res) {
    const contentType = (req.headers['content-type'] || '').toLowerCase()
    if (!contentType.includes('application/x-www-form-urlencoded')) {
        return sendHtml(res, 400, badRequestPage('Invalid form data'))
    }

    let body = ''
    try {
        body = await readRequestBody(req, MAX_BODY_SIZE)
    } catch (error) {
        if (error.code === 'PAYLOAD_TOO_LARGE') {
            return sendHtml(res, 413, payloadTooLargePage())
        }
        return sendHtml(res, 500, payloadTooLargePage('Server Error'))
    }

    const data = querystring.parse(body)
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''

    if (!name || !email) {
        return sendHtml(res, 400, badRequestPage('Invalid form data'))
    }

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)

    return sendHtml(res, 200, formSubmittedPage(safeName, safeEmail))
}