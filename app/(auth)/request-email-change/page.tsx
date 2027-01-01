import Footer from "@/components/common/ui/footer/page";
import RequestEmailChangeForm from "@/components/forms/request-email-change.form";
import { Metadata } from "next";
import Link from "next/link";
import { LuMail } from "react-icons/lu";


export const metadata:Metadata={
    title:'Change Email | Medicare HMS',
    description:'Change your MediCare account email address'
}

const RequestEmailChange=()=>{
    return(
        <main className="tracking-wide min-h-screen flex flex-col justify-center items-center bg-linear-to-br from-teal-50 via-slate-50 to-cyan-50 px-4 py-10">
            <div className="border border-slate-200 px-6 py-8 rounded-2xl w-full max-w-md bg-white shadow-slate-900/5">
                <div className="flex flex-col gap-2 mb-8">
                    <div className="mx-auto mb-2 w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center">
                        <LuMail size={30} className="text-teal-700"/>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 text-center">
                        Change Email
                    </h1>
                    <p className="text-sm text-slate-500 text-center">
                        Enter your new email address.We will send a verification OTP to confirm the change.
                    </p>
                    <RequestEmailChangeForm />
                                        <p className='text-sm text-slate-500 text-center mt-10'>
                                            Want to go back?
                                            <Link href='/login'>
                                                <span className='text-teal-700 font-semibold hover:underline'>
                                                    Login
                                                </span>
                                            </Link>
                                        </p>
                    
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default RequestEmailChange