import { getSession } from '@/lib/auth'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function Dashboard() {
    const session = await getSession()
    if (!session) {
        redirect('/auth/login')
    }

    // Fetch tests with basic info only to avoid huge payload if answers are large
    // But answers are Json so it's fine.
    const tests = await prisma.mentalTest.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' },
        take: 5
    })

    return (
        <div className="container px-4 py-8 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {session.user.name}</p>
                </div>
                <Link href="/test" className="mt-4 md:mt-0 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                    Take New Assessment
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* AI Chat Card */}
                <div className="p-6 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-xl shadow-lg col-span-1 lg:col-span-1">
                    <h2 className="text-xl font-bold mb-2">Need to talk?</h2>
                    <p className="mb-4 opacity-90 text-sm">Our AI companion is here to listen and provide support.</p>
                    {/* Placeholder for now, can link to bottom or a chat page */}
                    <div className="text-xs bg-white/20 p-2 rounded">
                        Chat interface will be available soon or use floating widget.
                    </div>
                    {/* Actually we will implement chat as a floating widget or a section */}
                </div>

                {/* History Card */}
                <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100 col-span-1 md:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-800">Recent Assessments</h2>
                        <Link href="/results" className="text-sm text-blue-600 hover:underline">View All</Link>
                    </div>

                    {tests.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            <p>No assessments taken yet.</p>
                            <Link href="/test" className="text-blue-600 hover:underline mt-2 inline-block">Start your first test</Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-200 text-gray-500 text-sm">
                                        <th className="pb-2">Date</th>
                                        <th className="pb-2">Score</th>
                                        <th className="pb-2 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {tests.map((test: any) => (
                                        <tr key={test.id} className="group hover:bg-gray-50">
                                            <td className="py-3 text-sm">{new Date(test.createdAt).toLocaleDateString()}</td>
                                            <td className="py-3">
                                                <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${test.score < 10 ? 'bg-green-100 text-green-700' :
                                                    test.score < 15 ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-red-100 text-red-700'
                                                    }`}>
                                                    {test.score} / 21
                                                </span>
                                            </td>
                                            <td className="py-3 text-right">
                                                <Link href={`/result/${test.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                                                    View Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
