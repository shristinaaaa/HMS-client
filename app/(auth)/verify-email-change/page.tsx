import Footer from '@/components/common/ui/footer/page'
import VerifyEmailChangeForm from '@/components/forms/verify-email-change.form'
import { Metadata } from 'next'
import Link from 'next/link'
import { LuCircleCheck } from 'react-icons/lu'

export const metadata: Metadata = {
    title: 'Verify Email | MediCare HMS',
    description: 'Verify your new MediCare email address'
}

interface IProps {
    searchParams: Promise<{
        email?: string
    }>
}

const VerifyEmailChange = async ({ searchParams }: IProps) => {

    const { email } = await searchParams;

    return (
        <main className='tracking-wide min-h-screen flex justify-center items-center flex-col bg-linear-to-br from-teal-50 via-slate-50 to-cyan-50 px-4 py-10'>

            {/* Container */}
            <div className='border border-slate-200 px-6 py-8 sm:px-8 rounded-2xl w-full max-w-md bg-white shadow-xl shadow-slate-900/5'>

                {/* Title */}
                <div className='flex flex-col gap-2 mb-8'>

                    {/* Icon */}
                    <div className='mx-auto mb-2 w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center'>

                        <LuCircleCheck
                            size={30}
                            className='text-teal-700'
                        />

                    </div>

                    <h1 className='text-2xl font-bold text-slate-800 text-center'>
                        Verify Your Email
                    </h1>

                    <p className='text-sm text-slate-500 text-center'>
                        Enter the verification OTP sent to your new email address.
                    </p>

                </div>

                {/* Form */}
                {email ? (
                    <VerifyEmailChangeForm email={email} />
                ) : (
                    <div className='text-center text-sm text-red-500'>
                        Email address is missing. Please request an email change again.
                    </div>
                )}

                {/* Additional Links */}
                <div className='text-center mt-6 pt-5 border-t border-slate-100'>

                    <p className='text-sm text-slate-500'>
                        Want to go back?{' '}

                        <Link href='/request-email-change'>
                            <span className='text-teal-700 font-semibold hover:underline'>
                                Change Email
                            </span>
                        </Link>
                    </p>

                </div>

            </div>

            <Footer />

        </main>
    )
}

export default VerifyEmailChange