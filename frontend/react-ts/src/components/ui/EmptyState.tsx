import { ClipboardList } from "lucide-react"

type EmptyStateProps = { message: string }

export default function EmptyState({ message }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-300 py-10 text-gray-500">
            <ClipboardList aria-hidden="true" className="size-8 text-gray-400" />
            <p>{message}</p>
        </div>
    )
}