import ResetPasswordForm from '@/components/forms/reset-password.form'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Reset Password | MediCare HMS',
    description: 'Reset your MediCare account password'
}

interface IProps {
    searchParams: Promise<{
        email?: string
    }>
}

const ResetPassword = async ({ searchParams }: IProps) => {

    const { email } = await searchParams

    return (
        <main className='tracking-wide min-h-screen flex justify-center items-center flex-col bg-linear-to-br from-teal-50 via-slate-50 to-cyan-50 px-4 py-10'>

            {/* Container */}
            <div className='border border-slate-200 px-6 py-8 sm:px-8 rounded-2xl w-full max-w-md bg-white shadow-xl shadow-slate-900/5'>

                {/* Title */}
                <div className='flex flex-col gap-2 mb-8'>

                    {/* Icon */}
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
                            <rect x="3" y="11" width="18" height="11" rx="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            <circle cx="12" cy="16" r="1" />
                        </svg>

                    </div>

                    <h1 className='text-2xl font-bold text-slate-800 text-center'>
                        Reset Password
                    </h1>

                    <p className='text-sm text-slate-500 text-center'>
                        Enter the OTP sent to your email and create a new password.
                    </p>

                </div>

                {/* Form */}
                {email ? (
                    <ResetPasswordForm email={email} otp='' newPassword='' confirmPassword='' />
                ) : (
                    <div className='text-center text-sm text-red-500'>
                        Email address is missing. Please request a new OTP.
                    </div>
                )}

                {/* Additional Links */}
                <div className='text-center mt-6 pt-5 border-t border-slate-100'>

                    <p className='text-sm text-slate-500'>
                        Remember your password?{' '}

                        <Link href='/login'>
                            <span className='text-teal-700 font-semibold hover:underline'>
                                Login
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

export default ResetPassword