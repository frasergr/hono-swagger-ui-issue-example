import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'

const users = new OpenAPIHono()

const listUsersRoute = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      description: 'List of users',
      content: {
        'application/json': {
          schema: z.object({
            users: z.array(z.object({ id: z.string(), name: z.string() })),
          }),
        },
      },
    },
  },
  tags: ['users'],
})

users.openapi(listUsersRoute, (c) => {
  return c.json({
    users: [
      { id: '1', name: 'Alice' },
      { id: '2', name: 'Bob' },
    ],
  })
})

users.doc('/openapi.json', {
  openapi: '3.0.0',
  info: {
    title: 'Users API',
    version: '1.0.0',
  },
})

export default users

