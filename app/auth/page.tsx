"use client";

import { auth } from "@/src/lib/better-auth/auth";
import { authClient } from "@/src/lib/better-auth/auth-client";
import { FormEvent, useState } from "react"
import toast from "react-hot-toast";

export default function AuthHome() {
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const onHandleSignUp = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        console.log(`
            ${name},
            ${email},
            ${password}    
        `);

        const { data, error } = await authClient.signUp.email({
            email, // user email address
            password,
            name
        }, {
            onRequest: (ctx) => {
                //show loading
                setIsLoading(true);
                toast.loading("Cadastrando...", { toasterId: 'toast-sign-up' })
            },
            onSuccess: (ctx) => {
                //redirect to the dashboard or sign in page
                toast.dismiss('toast-sign-up');
                toast.success("Cadastrado com Sucesso!");
                setIsLoading(false);
                form.reset();
            },
            onError: (ctx) => {
                // display the error message
                toast.dismiss('toast-sign-up');
                toast.error(ctx.error.message, { duration: 6000 });
                console.error(ctx.error.message);
                setIsLoading(false);
            },
        });
    }

    const onHandleSignIn = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        console.log(`
            ${email},
            ${password}    
        `);

        const { data, error } = await authClient.signIn.email({
            /**
             * The user email
             */
            email,
            /**
             * The user password
             */
            password,
            /**
             * A URL to redirect to after the user verifies their email (optional)
             */
            callbackURL: "/home",
            
        }, {
            onRequest: (ctx) => {
                //show loading
                setIsLoading(true);
                toast.loading("Realizando Login...", { toasterId: 'toast-sign-in' })
            },
            onSuccess: (ctx) => {
                //redirect to the dashboard or sign in page
                toast.dismiss('toast-sign-in');
                toast.success("Logado com Sucesso!");
                setIsLoading(false);
                form.reset();
            },
            onError: (ctx) => {
                // display the error message
                toast.dismiss('toast-sign-in');
                toast.error(ctx.error.message, { duration: 6000 });
                console.error(ctx.error.message);
                setIsLoading(false);
            }
        });
    }

    return (
        <main className="p-4 md:p-8 lg:p-24 flex items-center justify-center gap-8 min-h-screen bg-base-100">

            <div className="card card-border border-base-content/10 w-full max-w-sm  bg-base-100">
                <div className="card-body">
                    <h2 className="card-title text-2xl font-bold justify-center mb-2">
                        Login
                    </h2>
                    <p className="text-center text-base-content/60 text-sm mb-4">
                        Entre com suas credenciais
                    </p>

                    <form onSubmit={onHandleSignIn} id="form-sign-in">
                        {/* E-mail */}
                        <div className="form-control">
                            <label className="label" htmlFor="email">
                                <span className="label-text">E-mail</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="seu@email.com"
                                className="input input-bordered w-full"
                                onChange={(e) => setEmail(e.currentTarget.value)}
                            />
                        </div>

                        {/* Senha */}
                        <div className="form-control mt-4">
                            <label className="label" htmlFor="password">
                                <span className="label-text">Senha</span>
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                                onChange={(e) => setPassword(e.currentTarget.value.toString())}
                            />

                        </div>



                        {/* Botão */}
                        <div className="form-control mt-6">
                            <button type="submit" form="form-sign-in" className="btn btn-primary w-full" disabled={isLoading}>
                                {isLoading ? (
                                    <span className="loading loading-spinner loading-xs"></span>
                                ) : (
                                    'Entrar'
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Cadastro */}
                    <div className="text-center mt-4">
                        <span className="text-sm text-base-content/60">
                            Problemas para Entrar? Entre em contato com a equipe de T.I
                        </span>
                    </div>
                </div>
            </div>

            <div className="card card-border border-base-content/10 w-full max-w-sm  bg-base-100">
                <div className="card-body">
                    <h2 className="card-title text-2xl font-bold justify-center mb-2">
                        Criar conta
                    </h2>
                    <p className="text-center text-base-content/60 text-sm mb-4">
                        Preencha os dados para se registrar
                    </p>

                    <form onSubmit={onHandleSignUp}>
                        {/* Username */}
                        <div className="form-control">
                            <label className="label" htmlFor="username">
                                <span className="label-text">Usuário</span>
                            </label>
                            <input
                                id="username"
                                type="text"
                                placeholder="seu.usuario"
                                className="input input-bordered w-full"
                                onChange={(e) => setName(e.currentTarget.value)}
                            />
                        </div>

                        {/* E-mail */}
                        <div className="form-control mt-4">
                            <label className="label" htmlFor="email">
                                <span className="label-text">E-mail</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="seu@email.com"
                                className="input input-bordered w-full"
                                onChange={(e) => setEmail(e.currentTarget.value)}
                            />
                        </div>

                        {/* Senha */}
                        <div className="form-control mt-4">
                            <label className="label" htmlFor="password">
                                <span className="label-text">Senha</span>
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                                onChange={(e) => setPassword(e.currentTarget.value.toString())}
                            />
                        </div>

                        {/* Botão */}
                        <div className="form-control mt-6">
                            <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                                {isLoading ? (
                                    <span className="loading loading-spinner loading-xs"></span>
                                ) : (
                                    'Registrar'
                                )}
                            </button>
                        </div>
                    </form>


                </div>
            </div>
        </main>
    )
}