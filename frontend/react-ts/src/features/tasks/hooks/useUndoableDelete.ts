import { useToast } from "@/components/ui/toast/useToast";
import { useDeleteTask } from "@/features/tasks/hooks/useDeleteTask";
import type { Task } from "@/features/tasks/schema";
import { useEffect, useRef, useState } from "react";

const UNDO_DELAY = 5000;

export function useUndoableDelete() {
    const { mutate: deleteTask } = useDeleteTask();
    const { toast } = useToast();

    // untuk tampilan: tugas yang sedang menunggu dihapus
    const [pendingTask, setPendingTask] = useState<Task | null>(null);

    // untuk timer dan pembersihan: nilai terbaru tanpa terkena "closure basi"
    const pendingRef = useRef<Task | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearTimer = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = null;
    };

    // hapus sungguhan di server
    const commit = () => {
        clearTimer();
        const task = pendingRef.current;
        if (!task) return;

        pendingRef.current = null;
        setPendingTask(null);
        deleteTask(task.id, {
            onError: (error) => toast(error.message, "error"),
        });
    };

    const remove = (task: Task) => {
        commit(); // yang menunggu sebelumnya langsung dihapus
        pendingRef.current = task;
        setPendingTask(task);
        timerRef.current = setTimeout(commit, UNDO_DELAY);
    };

    const undo = () => {
        clearTimer();
        pendingRef.current = null;
        setPendingTask(null);
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            const task = pendingRef.current;
            if (task) deleteTask(task.id);
        }
    }, [deleteTask]);

    return { pendingTask, remove, undo }
}