import Button from "@/components/ui/button/Button";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import { useRegister } from "@/features/auth/hooks/useRegister";
import { registerSchema, type RegisterInput } from "@/features/auth/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router";

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
        defaultValues: { username: "", email: "", password: "" }
    });

    const { mutate, isPending, error } = useRegister();
    const navigate = useNavigate();

    const onSubmit = (data: RegisterInput) => {
        mutate(data, {
            onSuccess: () => navigate("/login")
        });
    };

    return (
        <div className="mx-auto mt-12 w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h1 className="text-2xl font-bold">Daftar</h1>
            <p className="mt-1 mb-6 text-sm text-gray-500 dark:text-gray-400">Daftar untuk bisa memulai tugasmu.</p>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                <FormField label="Username" error={errors.username?.message}>
                    {(fieldProps) => (
                        <Input type="text" autoComplete="username" {...fieldProps} {...register("username")} />
                    )}
                </FormField>

                <FormField label="Email" error={errors.email?.message}>
                    {(fieldProps) => (
                        <Input type="email" autoComplete="email" {...fieldProps} {...register("email")} />
                    )}
                </FormField>

                <FormField label="Password" error={errors.password?.message}>
                    {(fieldProps) => (
                        <PasswordInput autoComplete="new-password" {...fieldProps} {...register("password")} />
                    )}
                </FormField>

                {error && (
                    <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
                        {error.message}
                    </p>
                )}

                <Button type="submit" disabled={isPending}>
                    {isPending ? "Memproses..." : "Daftar"}
                </Button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                Sudah punya akun? <Link to="/login" className="text-blue-600 hover:underline dark:text-blue-400">Masuk</Link>
            </p>
        </div>
    )
}
