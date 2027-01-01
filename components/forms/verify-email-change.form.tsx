'use client'

import { verifyEmailChange } from "@/api/auth.api";
import { verifyEmailChangeSchema } from "@/schema/auth.schema";
import { TVerifyEmailChangeInput } from "@/types/auth.types";
import { yupResolver } from "@hookform/resolvers/yup/src/yup.js";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../common/ui/inputs/input";
import Button from "../common/ui/buttons/button";

interface IProps{
    email:string;
}

const VerifyEmailChangeForm=({email}:IProps)=>{
    const router =useRouter();
    const{register,handleSubmit,formState:{errors}}=useForm<TVerifyEmailChangeInput>({
          defaultValues:{otp:''},
          resolver:yupResolver(verifyEmailChangeSchema),
          mode:'all',
    });
    const {isPending,mutate}=useMutation({
          mutationFn:verifyEmailChange,
          onSuccess:(response)=>{
            toast.success(response.message ?? 'Email changed successly');
            router.push('/login');
          },
          onError:(error)=>{
            const message= typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Something went wrong';
            toast.error(message);
          }
    });
    const onSubmit:SubmitHandler<TVerifyEmailChangeInput>=(data)=>{
          mutate(data);
    };

    return(
        <form onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
        >
            <div className="flex flex-col gap-1">
                <label className="text-sm text-slate-700 font-semibold">
                    New Email Address
                </label>
                <div className="w-full border border-slate-200 bg-slate-50 py-3 px-3 text-sm text-slate-600 rounded-lg break-all">
                    {email}
                </div>
            </div>
            <Input 
               placeholder="Enter your 6 digit OTP"
               name="otp"
               id="otp"
               label="Verification OTP"
               type="text"
               register={register}
               required
               error={errors.otp?.message}
            />
            <div className="w-full mt-2">
                <Button 
                 type="submit"
                 disabled={isPending}
                 label={isPending ? 'Verifying OTP' : 'Verify Email'}
                />
            </div>
        </form>
    )
}

export default VerifyEmailChangeForm