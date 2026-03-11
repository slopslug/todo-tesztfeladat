import {db, Users, Events } from '../db'
import { Hono } from 'hono'
import { eq } from 'drizzle-orm'

export const route = new Hono()

route.get('/', async (c) => {
    const users = await db.select().from(Users)
    return c.json(users)
})

route.get('/:id', async (c) => {
    const id = c.req.param('id')
    const user = await db
    .select()
    .from(Users)
    .where(eq(Users.id, Number(id)))

    if (!user)
        return c.json({ error: 'User not found' }, 404)

    return c.json(user)
})

route.post('/', async (c) => {
    const { name, email } = await c.req.json()

    const result = await db
    .insert(Users)
    .values({ name, email })
    .$returningId()
    .then(r => r[0])

    const user = await db
    .select()
    .from(Users)
    .where(eq(Users.id, result.id))

    return c.json(user)
})

route.put('/:id', async c => {
    const id = c.req.param('id')
    const { name, email } = await c.req.json()

    await db
    .update(Users)
    .set({ name, email })
    .where(eq(Users.id, Number(id)))

    const user = await db
    .select()
    .from(Users)
    .where(eq(Users.id, Number(id)))

    return c.json(user)
})

route.delete('/:id', async c => {
    const id = c.req.param('id')

    await db
    .delete(Users)
    .where(eq(Users.id, Number(id)))

    return c.json({ message: 'User deleted' })
})