import { Hono } from 'hono'
import users from './users'
import widgets from './widgets'

const v1 = new Hono()

v1.route('/users', users)
v1.route('/widgets', widgets)

export default v1

