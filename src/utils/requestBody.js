export function readRequestBody(req, maxBytes) {
    return new Promise((resolve, reject) => {
        let size = 0
        const chunks = []

        req.on('data', (chunk) => {
            size += chunk.length

            if (size > maxBytes) {
                const err = new Error('Payload Too Large')
                err.code = 'PAYLOAD_TOO_LARGE'

                req.destroy(err)
                return reject(err)
            }

            chunks.push(chunk)
        })

        req.on('end', () => {
            resolve(Buffer.concat(chunks).toString('utf8'))
        })

        req.on('error', (err) => {
            reject(err)
        })
    })
}