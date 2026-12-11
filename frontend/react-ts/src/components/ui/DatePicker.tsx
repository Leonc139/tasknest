import { useEffect, useRef, useState } from "react";
import { DayPicker } from "@daypicker/react";
import { id } from "@daypicker/react/locale/id";
import "@daypicker/react/style.css";
import { CalendarDays } from "lucide-react";
import { displayDate, formatDate, parseDate } from "@/lib/date";

type DatePickerProps = {
    value: string;
    onChange: (value: string) => void;
    disablePast?: boolean | undefined;
    id?: string | undefined;
    "aria-invalid"?: boolean | undefined;
    "aria-describedby"?: string | undefined;
}

export default function DatePicker({ value, onChange, disablePast, ...fieldprops }: DatePickerProps) {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // tutup kalau klik di luar atau tekan Escape
    useEffect(() => {
        if (!open) return;

        const onClickOutside = (event: MouseEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        }

        document.addEventListener("mousedown", onClickOutside);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onClickOutside);
            document.removeEventListener("keydown", onKeyDown);
        }
    }, [open])

    return (
        <div ref={wrapperRef} className="relative">
            <button
                type="button"
                {...fieldprops}
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="flex w-full cursor-pointer items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-left outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 aria-invalid:border-red-500 dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-blue-900"
            >
                <span className={value ? "" : "text-gray-400 dark:text-gray-500"}>
                    {value ? displayDate(value) : "Pilih tanggal"}
                </span>
                <CalendarDays aria-hidden="true" className="size-4 text-gray-400 dark:text-gray-500" />
            </button>

            {open && (
                <div
                    role="dialog"
                    aria-label="Pilih tanggal tenggat"
                    className="absolute left-0 z-10 mt-1 rounded-xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800 dark:bg-gray-900"
                >
                    <DayPicker
                        mode="single"
                        locale={id}
                        disabled={disablePast ? { before: new Date() } : undefined}
                        selected={parseDate(value)}
                        defaultMonth={parseDate(value)}
                        onSelect={(date) => {
                            onChange(date ? formatDate(date) : "");
                            setOpen(false);
                        }}
                    />

                    {value && (
                        <button
                            type="button"
                            onClick={() => { onChange(""); setOpen(false); }}
                            className="mt-1 w-full cursor-pointer rounded-md py-1 text-sm text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                        >
                            Hapus tanggal
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}