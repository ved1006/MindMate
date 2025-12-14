'use client'

import { useState, useTransition } from 'react'
import { submitTest } from '@/lib/actions'
import { Loader2 } from 'lucide-react'

const questions = [
    "Feeling nervous, anxious, or on edge",
    "Not being able to stop or control worrying",
    "Worrying too much about different things",
    "Trouble relaxing",
    "Being so restless that it is hard to sit still",
    "Becoming easily annoyed or irritable",
    "Feeling afraid as if something awful might happen"
]

const options = [
    { label: "Not at all", value: 0 },
    { label: "Several days", value: 1 },
    { label: "More than half the days", value: 2 },
    { label: "Nearly every day", value: 3 }
]

export default function MentalTest() {
    const [answers, setAnswers] = useState<Record<number, number>>({})
    const [isPending, startTransition] = useTransition()

    const handleSelect = (qIndex: number, value: number) => {
        setAnswers(prev => ({ ...prev, [qIndex]: value }))
    }

    const isComplete = questions.every((_, i) => answers[i] !== undefined)

    const handleSubmit = () => {
        if (!isComplete) return
        const score = Object.values(answers).reduce((a, b) => a + b, 0)

        startTransition(async () => {
            await submitTest(score, answers)
        })
    }

    return (
        <div className="container px-4 py-8 mx-auto max-w-2xl bg-white shadow-lg rounded-xl my-8">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Anxiety Assessment (GAD-7)</h1>
                <p className="text-gray-500">
                    Over the last 2 weeks, how often have you been bothered by the following problems?
                </p>
            </div>

            <div className="space-y-8">
                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="p-4 bg-gray-50 rounded-lg">
                        <p className="font-medium text-lg mb-4 text-gray-800">{qIndex + 1}. {q}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {options.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={() => handleSelect(qIndex, opt.value)}
                                    className={`px-4 py-3 text-sm rounded-md transition-all ${answers[qIndex] === opt.value
                                            ? 'bg-blue-600 text-white shadow-md'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                        }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={handleSubmit}
                    disabled={!isComplete || isPending}
                    className={`px-8 py-3 rounded-lg text-white font-bold text-lg transition-all ${!isComplete || isPending
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
                        }`}
                >
                    {isPending ? (
                        <span className="flex items-center gap-2">
                            <Loader2 className="animate-spin" /> Processing...
                        </span>
                    ) : 'Submit Assessment'}
                </button>
            </div>
        </div>
    )
}
