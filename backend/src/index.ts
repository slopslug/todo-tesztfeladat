import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { logger } from 'hono/logger'

import { route as usersRoute } from './routes/users'
import { route as eventsRoute } from './routes/events'

const app = new Hono()

app.use(logger())
app.route('/users', usersRoute)
app.route('/events', eventsRoute)

serve({fetch: app.fetch, port: 3000}, () => console.log('running on 3000'))