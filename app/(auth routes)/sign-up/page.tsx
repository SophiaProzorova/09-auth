"use client";

import type { AxiosError } from "axios";
import { register, type RegisterRequest } from "@/lib/api/clientApi";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import css from "../AuthForm.module.css";

const SignUp = () => {
    const router = useRouter();
    const [error, setError] = useState('');
    const setUser = useAuthStore((state) => state.setUser);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        try {
            const formValues = Object.fromEntries(formData) as RegisterRequest;
            const res = await register(formValues);
            if (res) {
                setUser(res);
                router.push("/profile")
            } else {
                setError("Invalid email or password")
            }
        } catch (error){
            setError(
                (error as AxiosError<{ error?: string }>).response?.data?.error ??
                    (error as AxiosError).message ??
                        "Oops... some error"
            )
        }
    }

    return(
        <main className={css.mainContent}>
            <h1 className={css.formTitle}>Sign up</h1>
            <form className={css.form} onSubmit={handleSubmit}>
                <div className={css.formGroup}>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" className={css.input} required />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" className={css.input} required />
                </div>

                <div className={css.actions}>
                    <button type="submit" className={css.submitButton}>
                        Register
                    </button>
                </div>

                <p className={css.error}>{error}</p>
            </form>
        </main>
    )

};

export default SignUp;
