export type AnswerFeedback = { correct: boolean; message: string };

export default function Feedback({ result }: { result?: AnswerFeedback }) {
    return (
        <div role="status">
            {result && <p className={`mt-3 rounded-xl p-3 text-sm font-semibold ${result.correct ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                {result.message}
            </p>}
        </div>
    );
}

