import Button from "@/components/ui/Button";
import { useEffect, useRef } from "react";

type ConfirmDialogProps = {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string | undefined;
    pendingLabel?: string | undefined;
    isPending?: boolean | undefined;
    onConfirm: () => void;
    onCancel: () => void;
}
export default function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel = "Hapus",
    pendingLabel = "Memproses...",
    isPending,
    onConfirm,
    onCancel
}: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open) {
            // Mencegah error jika dialog sudah terbuka
            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            dialog.close();
        }
    }, [open])

    return (
        <dialog ref={dialogRef} onClose={onCancel} className="m-auto w-full max-w-sm rounded-xl p-6 shadow-xl backdrop:bg-black/40">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <p className="mt-2 text-sm text-gray-600">{description}</p>
            <div className="mt-6 flex justify-end gap-2">
                <Button variant="secondary" onClick={onCancel} disabled={isPending}>Batal</Button>
                <Button variant="danger" onClick={onConfirm} disabled={isPending}>
                    {isPending ? pendingLabel : confirmLabel}
                </Button>
            </div>
        </dialog>
    )
}
