import http from 'http'
import { routeRequest } from './router.js'
import { sendHtml } from './utils/html.js'
import { serverErrorPage } from './utils/html.js'

const PORT = Number(process.env.PORT) || 3000

const server = http.createServer(async (req, res) => {
    try {
        await routeRequest(req, res)
    } catch (error) {
        console.error('Server error:', error)
        sendHtml(res, 500, serverErrorPage())
    }
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})