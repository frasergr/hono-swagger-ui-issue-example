import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'

const widgets = new OpenAPIHono()

const listWidgetsRoute = createRoute({
  method: 'get',
  path: '/items',
  request: {
    query: z.object({
      limit: z
        .string()
        .regex(/^\d+$/)
        .optional()
        .openapi({ description: 'Max items to return' }),
    }),
  },
  responses: {
    200: {
      description: 'List of widgets',
      content: {
        'application/json': {
          schema: z.object({
            items: z.array(
              z.object({ id: z.string(), name: z.string() })
            ),
          }),
        },
      },
    },
  },
  tags: ['widgets'],
})

widgets.openapi(listWidgetsRoute, (c) => {
  const limitParam = c.req.query('limit')
  const limit = limitParam ? Math.max(0, parseInt(limitParam)) : 3
  const items = Array.from({ length: limit || 0 }).map((_, i) => ({
    id: String(i + 1),
    name: `Widget #${i + 1}`,
  }))
  return c.json({ items }, 200)
})

widgets.doc('/openapi.json', {
  openapi: '3.0.0',
  info: {
    title: 'Widgets API',
    version: '1.0.0',
  },
})

export default widgets

