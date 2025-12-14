import { getSession } from '@/lib/auth'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function ResultPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    if (!session) redirect('/auth/login')

    const { id } = params
    const testId = parseInt(id)

    if (isNaN(testId)) {
        return <div>Invalid Test ID</div>
    }

    const test = await prisma.mentalTest.findUnique({
        where: { id: testId }
    })

    // Security check
    if (!test || test.userId !== session.user.id) {
        return <div>Test not found or access denied</div>
    }

    const score = test.score
    let severity = ''
    let description = ''
    let colorClass = ''

    if (score <= 4) {
        severity = 'Minimal Anxiety'
        description = 'Your results indicate minimal anxiety. Keep up the good work maintaining your mental wellness!'
        colorClass = 'text-green-600 bg-green-50 border-green-200'
    } else if (score <= 9) {
        severity = 'Mild Anxiety'
        description = 'Your results indicate mild anxiety. Consider monitoring your stress levels and practicing relaxation.'
        colorClass = 'text-yellow-600 bg-yellow-50 border-yellow-200'
    } else if (score <= 14) {
        severity = 'Moderate Anxiety'
        description = 'Your results indicate moderate anxiety. It might be helpful to talk to a professional or use our AI companion for support.'
        colorClass = 'text-orange-600 bg-orange-50 border-orange-200'
    } else {
        severity = 'Severe Anxiety'
        description = 'Your results indicate severe anxiety. We strongly recommend seeking professional help. You are not alone.'
        colorClass = 'text-red-600 bg-red-50 border-red-200'
    }

    return (
        <div className="container px-4 py-8 mx-auto max-w-2xl">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-8 text-center border-b border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Assessment Results</h1>
                    <p className="text-gray-500 text-sm">Date: {new Date(test.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="p-8 text-center">
                    <div className="text-6xl font-bold text-gray-800 mb-4">{score} <span className="text-2xl text-gray-400 font-normal">/ 21</span></div>

                    <div className={`inline-block px-6 py-2 rounded-full border ${colorClass} mb-6`}>
                        <span className="font-bold text-lg">{severity}</span>
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                        {description}
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link href="/dashboard" className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors">
                            Back to Dashboard
                        </Link>
                        <Link href="/dashboard"/* TODO: Link to chat */ className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-md">
                            Discuss with AI Companion
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
