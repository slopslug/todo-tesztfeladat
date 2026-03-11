import {db, Users, Events } from '../db'
import { Hono } from 'hono'
import { eq } from 'drizzle-orm'

export const route = new Hono()

route.get('/', async (c) => {
    const events = await db.select().from(Events)
    return c.json(events)
})

route.get('/:id', async (c) => {
    const id = c.req.param('id')
    const event = await db
    .select()
    .from(Events)
    .where(eq(Events.id, Number(id)))

    if (!event)
        return c.json({ error: 'Event not found' }, 404)

    return c.json(event)
})

route.post('/', async (c) => {
    const { title, description, date, user } = await c.req.json()

    const result = await db
    .insert(Events)
    .values({ title, description, date, user })
    .$returningId()
    .then(r => r[0])

    const event = await db
    .select()
    .from(Events)
    .where(eq(Events.id, result.id))

    return c.json(event)
})

route.put('/:id', async c => {
    const id = c.req.param('id')
    const { title, description, date, user } = await c.req.json()

    await db
    .update(Events)
    .set({ title, description, date, user })
    .where(eq(Events.id, Number(id)))

    const event = await db
    .select()
    .from(Events)
    .where(eq(Events.id, Number(id)))

    return c.json(event)
})

route.delete('/:id', async c => {
    const id = c.req.param('id')

    await db
    .delete(Events)
    .where(eq(Events.id, Number(id)))

    return c.json({ message: 'Event deleted' })
})