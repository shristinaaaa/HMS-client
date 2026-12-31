'use client'

import { forgotPassword } from "@/api/auth.api"
import { forgotPasswordSchema } from "@/schema/auth.schema"
import { TForgotPasswordInput } from "@/types/auth.types"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { SubmitHandler, useForm } from "react-hook-form"
import toast from "react-hot-toast"
import Input from "../common/ui/inputs/input"
import Button from "../common/ui/buttons/button"


const ForgotPasswordForm=()=>{
    const router=useRouter();

    const{register,handleSubmit,formState:{errors}}=useForm<TForgotPasswordInput>({
        defaultValues:{
            email:''
        },
        resolver:yupResolver(forgotPasswordSchema),
        mode:'all'
    })

    const {isPending,mutate}=useMutation({
        mutationFn:forgotPassword,
        onSuccess:(response,formData)=>{
            toast.success(response.message??'OTP sent successfully')
            router.push(`/reset-password?email=${encodeURIComponent(formData.email)}`)
        },
        onError:(error)=>{
            const message=typeof error ==='object' && 
            error !== null &&
            'message' in error ? String(error.message) : 'Something went wrong'
            toast.error(message)
        }
    })
    const onSubmit:SubmitHandler<TForgotPasswordInput>=(formData)=>{
        mutate(formData);
    }
    return(
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
            <Input 
             placeholder='john@gmail.com'
             name='email'
             id='email'
             label='Email Address'
             type='email'  
             register={register}
             required
             error={errors?.email?.message}
            />

            <div className="w-full mt-2">
                <Button 
                    type='submit'
                    disabled={isPending}
                    label={
                        isPending? 'Sending OTP...' : 'Send OTP'
                    }
                />
            </div>
        </form>
    )
}

export default ForgotPasswordForm