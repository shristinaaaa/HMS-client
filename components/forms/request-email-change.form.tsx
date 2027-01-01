'use client'

import { requestEmailChange } from "@/api/auth.api";
import { requestEmailChangeSchema } from "@/schema/auth.schema";
import { TRequestEmailChangeInput } from "@/types/auth.types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation"
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Input from "../common/ui/inputs/input";
import Button from "../common/ui/buttons/button";


const RequestEmailChangeForm=()=>{
    const router = useRouter();

    const{register,handleSubmit,formState:{errors}}=useForm<TRequestEmailChangeInput>({
        defaultValues : {newEmail:''},
        resolver:yupResolver(requestEmailChangeSchema),
        mode:'all'
    }
);

const {isPending,mutate}=useMutation({
    mutationFn:requestEmailChange,
    onSuccess:(response, data)=>{
        toast.success(response.message ?? 'OTP sent successfully')
    
    router.push(`/verify-email-change?email=${encodeURIComponent(data.newEmail)}`);
    },
    onError:(error)=>{
        const message=typeof error === 'object' && error!=null && 'message' in error ? String(error.message) : 'Something went wrong';
        toast.error(message); 
    }
});

const onSubmit:SubmitHandler<TRequestEmailChangeInput>=(data)=>{
    mutate(data);
};

return(
    <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
    >
        <Input 
            placeholder="Enter your new email address"
            name="newEmail"
            id="newEmail"
            label="Enter New Email Address"
            type="email"
            register={register}
            required
            error={errors.newEmail?.message}
        />

        <div>
            <Button 
              type="submit"
              disabled={isPending}
              label={isPending ? 'Sending OTP...' : 'Send Verification OTP'}
            />
        </div>
    </form>
);

};

export default RequestEmailChangeForm;