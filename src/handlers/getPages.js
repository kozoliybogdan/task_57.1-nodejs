import { sendHtml, pageTemplate, notFoundPage } from '../utils/html.js'

export function handleGetPages(pathname, res) {
    if (pathname === '/') {
        return sendHtml(
            res,
            200,
            pageTemplate('Home', 'Welcome to the Home Page')
        )
    }

    if (pathname === '/about') {
        return sendHtml(
            res,
            200,
            pageTemplate('About', 'Learn more about us')
        )
    }

    if (pathname === '/contact') {
        return sendHtml(
            res,
            200,
            pageTemplate('Contact', 'Get in touch')
        )
    }

    return sendHtml(res, 404, notFoundPage())
}