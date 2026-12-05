
import Link from 'next/link'

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-6">

            <div className="text-center max-w-2xl">

                <h1 className="text-4xl font-bold text-blue-800 mb-4">
                    Welcome to MediCare Hospital
                </h1>

                <p className="text-gray-600 text-lg mb-8">
                    Your Health, Our Priority. Manage appointments and
                    access healthcare services easily with our Hospital
                    Management System.
                </p>

                <div className="flex gap-4 justify-center">

                    <Link
                        href="/login"
                        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
                    >
                        Login
                    </Link>

                    <Link
                        href="/register"
                        className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-md hover:bg-blue-50"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </main>
    )
}
