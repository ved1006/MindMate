import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { logout } from '@/lib/actions'
import { Activity } from 'lucide-react'

export default async function Navbar() {
    const session = await getSession()

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 bg-opacity-80 backdrop-blur-md">
            <div className="container px-4 py-3 mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
                    <Activity className="w-6 h-6" />
                    MindMate
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900 hidden md:block">Home</Link>
                    {session ? (
                        <>
                            <Link href="/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-900">Dashboard</Link>
                            <Link href="/test" className="text-sm font-medium text-gray-500 hover:text-gray-900">Assessment</Link>
                            <Link href="/result/latest" className="text-sm font-medium text-gray-500 hover:text-gray-900 hidden md:block">Results</Link>
                            <form action={logout}>
                                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition-colors">
                                    Logout
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <Link href="/auth/login" className="text-sm font-medium text-gray-500 hover:text-gray-900">Login</Link>
                            <Link href="/auth/signup" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
