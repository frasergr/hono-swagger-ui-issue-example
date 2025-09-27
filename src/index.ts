import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { swaggerUI } from '@hono/swagger-ui'
import v1 from './routes/v1/index'

const app = new Hono()

app.route('/v1', v1)

// these swagger UI routes work 
// http://localhost:8787/user-docs
app.get('/user-docs', swaggerUI({ url: '/v1/users/openapi.json' }))
// http://localhost:8787/widget-docs
app.get('/widget-docs', swaggerUI({ url: '/v1/widgets/openapi.json' }))

// this combined route does not work. the ui states 'No API definition provided.'
// http://localhost:8787/docs
app.get(
  '/docs',
  swaggerUI({
    urls: [
      { url: '/v1/users/openapi.json', name: 'users' },
      { url: '/v1/widgets/openapi.json', name: 'widgets' },
    ],
  })
)

const port = Number(process.env.PORT ?? 8787)
console.log(`Listening on http://localhost:${port}`)
serve({ fetch: app.fetch, port })
