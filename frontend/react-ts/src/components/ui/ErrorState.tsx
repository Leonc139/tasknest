type ErrorProps = { message: string }

const ErrorState = ({ message }: ErrorProps) => {
    return (
        <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        >
            Gagal memuat data. {message}
        </div>
    )
}

export default ErrorState;