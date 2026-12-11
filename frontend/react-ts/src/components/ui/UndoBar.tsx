import Button from "@/components/ui/button/Button";

type UndoBarProps = {
    message: string;
    onUndo: () => void;
};

const UndoBar = ({ message, onUndo }: UndoBarProps) => {
    return (
        <div
            role="status"
            className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-md bg-gray-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-gray-100 dark:text-gray-900"
        >
            <span className="min-w-0 truncate">{message}</span>
            <Button
                variant="secondary"
                className="shrink-0"
                onClick={onUndo}
            >
                Urungkan
            </Button>
        </div>
    );
};

export default UndoBar;