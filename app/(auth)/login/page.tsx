import LoginForm from '@/components/forms/login.form'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Login | E Commerce',
    description: ''
}

const Login = () => {
    return (
        <main className='tracking-wide min-h-screen flex justify-center items-center flex-col bg-gradient-to-br from-teal-50 via-slate-50 to-cyan-50 px-4 py-10'>

            {/* Container */}
            <div className='border border-slate-200 px-6 py-8 sm:px-8 rounded-2xl w-full max-w-md bg-white shadow-xl shadow-slate-900/5'>

                {/* Title */}
                <div className='flex flex-col gap-2 mb-8'>

                    <div className='mx-auto mb-2 w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center'>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="30"
                            height="30"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#0f766e"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 6v12M6 12h12" />
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                        </svg>
                    </div>

                    <h1 className='text-2xl font-bold text-slate-800 text-center'>
                        Login
                    </h1>

                    <p className='text-sm text-slate-500 text-center'>
                        Fill the form below to continue shopping.
                    </p>
                </div>

                <LoginForm />

                {/* Additional Links */}
                <div className='text-center mt-6 pt-5 border-t border-slate-100'>

                    {/* <Link href={'/forgot-password'}>
                        <small className='text-teal-600 hover:text-teal-700 text-center'>
                            Forgot password?
                        </small>
                    </Link> */}

                    <p className='text-sm text-slate-500'>
                        Don&apos;t have an Account?{' '}
                        <Link href={'/register'}>
                            <span className='text-teal-700 font-semibold hover:underline'>
                                Create Account
                            </span>
                        </Link>
                    </p>
                </div>

            </div>

            <p className='text-xs text-slate-400 mt-6'>
                MediCare Hospital Management System
            </p>

        </main>
    )
}

export default Login