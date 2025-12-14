const { hash } = require('bcryptjs')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    try {
        console.log('Testing bcrypt...')
        const h = await hash('testpass', 10)
        console.log('Bcrypt OK. Hash:', h.substring(0, 10) + '...')

        console.log('Testing DB Write...')
        const email = `test${Date.now()}@example.com`
        const user = await prisma.user.create({
            data: {
                email,
                password: h,
                name: 'Test User'
            }
        })
        console.log('DB Write OK. Created user:', user.id)

        // Cleanup
        await prisma.user.delete({ where: { id: user.id } })
        console.log('Cleanup OK.')
    } catch (e) {
        console.error('Test FAILED:', e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
