import { fetchSubtasks } from "@/features/subtasks/api";
import { useQuery } from "@tanstack/react-query";

export function useSubtasks(taskId: number) {
    return useQuery({
        queryKey: ["subtasks", taskId],
        queryFn: () => fetchSubtasks(taskId)
    })
}