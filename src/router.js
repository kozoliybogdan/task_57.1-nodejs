import { URL } from 'url'
import { sendHtml, notFoundPage } from './utils/html.js'
import { handleGetPages } from './handlers/getPages.js'
import { handleSubmitForm } from './handlers/submitForm.js'

export async function routeRequest(req, res) {
  const method = (req.method || 'GET').toUpperCase()
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname

  if (method === 'GET') {
    return handleGetPages(pathname, res)
  }

  if (method === 'POST') {
    if (pathname === '/submit') {
      return handleSubmitForm(req, res)
    }
  }

  return sendHtml(res, 404, notFoundPage())
}