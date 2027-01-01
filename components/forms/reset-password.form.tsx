'use client'

import { resetPassword } from "@/api/auth.api";
import { resetPasswordSchema } from "@/schema/auth.schema";
import { TResetPasswordInput } from "@/types/auth.types"
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation"
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../common/ui/inputs/input";
import Button from "../common/ui/buttons/button";


const ResetPasswordForm =(data:TResetPasswordInput)=>{
    const router= useRouter();

    const {register,handleSubmit,formState:{errors}}=useForm<TResetPasswordInput>({
        defaultValues:{
            otp:'',
            newPassword:'',
            confirmPassword:''
        },
        resolver:yupResolver(resetPasswordSchema),
        mode:'all'
    });

    const {mutate,isPending}=useMutation({
        mutationFn:resetPassword,
        onSuccess:(response)=>{
            toast.success(response.message ?? 'Password reset successfully');
            router.push('/login');
        },
        onError:(error)=>{
            const message= typeof error === 'object' && error!= null && 'message' in error ? String(error.message) : 'Something went wrong';
            toast.error(message);
        }
    });

    const onSubmit:SubmitHandler<TResetPasswordInput>=(data)=>{
        const payload:TResetPasswordInput={email:data.email,
            otp:data.otp,
            newPassword:data.newPassword,
            confirmPassword:data.confirmPassword
        }  
        mutate(payload);
    };
    return(
        <form
           onSubmit={handleSubmit(onSubmit)}
           className="flex flex-col gap-5"
        >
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

             <Input 
                placeholder="Enter your new password"
                name="newPassword"
                id="newPassword"
                label="newPassword"
                type="password"
                register={register}
                required
                error={errors.newPassword?.message}
             />

             <Input 
                placeholder="Confirm your new Password"
                name="confirmPassword"
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                register={register}
                required
                error={errors.confirmPassword?.message}
             />

             <div className="w-full mt-2">
                <Button 
                  type="submit"
                  disabled={isPending}
                  label={
                    isPending ? 'Resetting Password...' : 'Reset Password'
                  }
                />
             </div>


        </form>
    );
};

export default ResetPasswordForm;