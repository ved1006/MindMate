import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">404</h2>
            <p className="text-gray-500 text-lg mb-8">Could not find the requested resource</p>
            <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Return Home
            </Link>
        </div>
    )
}
