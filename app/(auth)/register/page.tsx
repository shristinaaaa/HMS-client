
import RegisterForm from '@/components/forms/register.form'
import Link from 'next/link'

const RegisterPage = () => {
    return (
        <main className='tracking-wider min-h-screen flex justify-center items-center flex-col bg-gray-50 py-8 px-4'>

            {/* Container */}
            <div className='border border-gray-300 px-5 py-6 rounded-md w-full max-w-lg bg-white shadow-sm'>

                {/* Title */}
                <div className='flex flex-col gap-1 mb-5'>
                    <h1 className='text-2xl font-semibold text-gray-700 text-center'>
                        Create Account
                    </h1>

                    <p className='text-xs text-gray-500 text-center'>
                        Register to access our Hospital Management System.
                    </p>
                </div>

                {/* Register Form */}
                <RegisterForm />

                {/* Login Link */}
                <div className='text-center mt-4'>
                    <p className='text-xs text-gray-600'>
                        Already have an account?{' '}
                        <Link
                            href='/login'
                            className='text-blue-500 italic hover:underline'
                        >
                            Login
                        </Link>
                    </p>
                </div>

            </div>

        </main>
    )
}

export default RegisterPage
