import clsx from "clsx";

const RADIUS = 15;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type ProgressRingProps = {
    done: number;
    total: number;
    label: string;
}

const ProgressRing = ({ done, total, label }: ProgressRingProps) => {
    const filled = total > 0 ? (CIRCUMFERENCE * done) / total : 0;

    return (
        <span className="relative inline-flex size-8 shrink-0 sm:size-10">
            <svg viewBox="0 0 38 38" aria-hidden="true" className="size-full -rotate-90">
                <circle cx="19" cy="19" r={RADIUS} fill="none" strokeWidth="3.5" className="stroke-gray-100 dark:stroke-gray-800" />
                {done > 0 && (
                    <circle
                        cx="19" cy="19" r={RADIUS} fill="none" strokeWidth="3.5" strokeLinecap="round"
                        strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
                        className={clsx(done === total ? "stroke-green-500" : "stroke-blue-600")}
                    />
                )}
            </svg>
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-gray-700 dark:text-gray-200">
                {done}/{total}
            </span>
            <span className="sr-only">{done} dari {total} {label}</span>
        </span>
    )
}

export default ProgressRing;
