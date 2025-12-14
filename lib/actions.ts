'use server'

import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { encrypt, hashPassword, verifyPassword, getSession } from '@/lib/auth'
import { cookies } from 'next/headers'

export async function signup(prevState: any, formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string

    if (!email || !password) {
        return { message: 'Missing required fields' }
    }

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } })
        if (existingUser) {
            return { message: 'User already exists' }
        }

        const hashedPassword = await hashPassword(password)
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
            },
        })

        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000)
        const session = await encrypt({ user: { id: user.id, email: user.email, name: user.name }, expires })

            ; (await cookies()).set('session', session, { expires, httpOnly: true })
    } catch (error) {
        console.error('Signup error:', error);
        return { message: 'Something went wrong: ' + (error as Error).message }
    }

    redirect('/dashboard')
}

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
        return { message: 'Missing required fields' }
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) {
            return { message: 'Invalid credentials' }
        }

        const isValid = await verifyPassword(password, user.password)
        if (!isValid) {
            return { message: 'Invalid credentials' }
        }

        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000)
        const session = await encrypt({ user: { id: user.id, email: user.email, name: user.name }, expires })

            ; (await cookies()).set('session', session, { expires, httpOnly: true })
    } catch (error) {
        console.error('Login error:', error);
        return { message: 'Something went wrong: ' + (error as Error).message }
    }

    redirect('/dashboard')
}

export async function logout() {
    ; (await cookies()).set('session', '', { expires: new Date(0) })
    redirect('/auth/login')
}

export async function submitTest(score: number, answers: any) {
    const session = await getSession()
    if (!session) redirect('/auth/login')

    const test = await prisma.mentalTest.create({
        data: {
            userId: session.user.id,
            score,
            answers,
        }
    })

    redirect(`/result/${test.id}`)
}
