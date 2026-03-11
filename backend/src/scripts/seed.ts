import {db, Users, Events} from '../db'

await db.transaction(async (tx) => {
    tx.execute('set foreign_key_checks = 0')
    tx.execute('truncate table users')
    tx.execute('truncate table events')
    tx.execute('set foreign_key_checks = 1')

    await tx.insert(Users).values([
        {id: 1, name: 'Bob', email: 'bob@work.com'},
        {id: 2, name: 'Alice', email: 'alice@work.com'},
        {id: 3, name: 'Chad', email: 'bossofall1987@bad.net'},
        {id: 4, name: 'william woodless', email: 'willwood@joker.net'}
    ])
    
    await tx.insert(Events).values([
        {id: 1, title: 'Bob\'s birthday', description: 'Bob is turning 30!', date: new Date('2024-07-01'), user: 1},
        {id: 2, title: 'Alice\'s birthday', description: 'Alice is turning 25!', date: new Date('2024-08-01'), user: 2},
        {id: 3, title: 'Chad\'s birthday', description: 'Chad is turning 37!', date: new Date('2024-09-01'), user: 3},
        {id: 4, title: 'Bob\'s work anniversary', description: 'Bob has been working for 5 years!', date: new Date('2024-10-01'), user: 1},
        {id: 5, title: 'Alice\'s work anniversary', description: 'Alice has been working for 3 years!', date: new Date('2024-11-01'), user: 2},
        {id: 6, title: 'Chad\'s work anniversary', description: 'Chad has been working for 10 years!', date: new Date('2024-12-01'), user: 3},
        {id: 7, title: 'William\'s birthday', description: 'William is turning 40!', date: new Date('2024-07-15'), user: 4},
        {id: 8, title: 'William\'s work anniversary', description: 'William has been working for 15 years!', date: new Date('2024-08-15'), user: 4}
    ])
})

process.exit(0)