import Button from "@/components/ui/button/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { loginSchema, type LoginInput } from "@/features/auth/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router";

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" }
    });

    const { mutate, isPending, error } = useLogin();
    const navigate = useNavigate();

    const onSubmit = (data: LoginInput) => {
        mutate(data, {
            onSuccess: () => navigate("/")
        });
    };

    return (
        <div className="mx-auto mt-12 w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h1 className="text-2xl font-bold">Masuk</h1>
            <p className="mt-1 mb-6 text-sm text-gray-500 dark:text-gray-400">Masuk untuk melihat tugasmu.</p>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <FormField label="Email" error={errors.email?.message}>
                    {(fieldProps) => (
                        <Input type="email" autoComplete="email" {...fieldProps} {...register("email")} />
                    )}
                </FormField>

                <FormField label="Password" error={errors.password?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="current-password" {...fieldProps} {...register("password")} />
                    )}
                </FormField>

                {error && (
                    <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
                        {error.message}
                    </p>
                )}

                <Button type="submit" disabled={isPending}>
                    {isPending ? "Memproses..." : "Masuk"}
                </Button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                Belum punya akun? <Link to="/register" className="text-blue-600 hover:underline dark:text-blue-400">Daftar</Link>
            </p>
        </div>
    )
}
