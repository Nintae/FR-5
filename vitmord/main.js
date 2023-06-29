const user1 = {
    role: 'admin',
    sizes: {
        height: 182,
        width: 50
    }
}

const user2 = {
    country: 'ru'
}

const user3 = structuredClone(user1, user2)

user3.sizes.height = 190

console.log(user1, user3)
