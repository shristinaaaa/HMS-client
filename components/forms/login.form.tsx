
'use client'

import Input from '../common/ui/inputs/input'
import Button from '../common/ui/buttons/button'
import { SubmitHandler, useForm } from 'react-hook-form'
import { TLoginInput } from '@/types/auth.types'
import { yupResolver } from '@hookform/resolvers/yup'
import { loginSchema } from '@/schema/auth.schema'
import { login } from '@/api/auth.api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Role } from '@/types/enum.types'

const LoginForm = () => {

    const router = useRouter()
    const queryClient = useQueryClient()

    const {
        register,
        handleSubmit,
        formState: { errors }  // handle submit ko error wala part UI ma dekhauna
    } = useForm<TLoginInput>({
        defaultValues: {
            email: '',
            password: ''
        },
        resolver: yupResolver(loginSchema),
        mode: 'all'
    })

    const { isPending, mutate } = useMutation({
        mutationFn: login,

        onSuccess: (response) => {

            // Navigate user based on role
            const userRole = response.data.user.role

            switch (userRole) {

                case Role.ADMIN:
                    router.replace("/dashboard/admin")
                    break

                case Role.DOCTOR:
                    router.replace("/dashboard/doctor")
                    break

                case Role.PATIENT:
                    router.replace("/dashboard/patient")
                    break

                case Role.RECEPTIONIST:
                    router.replace("/dashboard/receptionist")
                    break

                default:
                    router.replace("/login")
                    toast.error("Invalid user role")
                    return
            }

            toast.success(response.message ?? 'Login successful!')

            console.log(response.data.user)

            queryClient.invalidateQueries({
                queryKey: ['profile']
            })
        },

        onError: (error: unknown) => {
        const message =
        error instanceof Error
            ? error.message
            : typeof error === 'object' &&
              error !== null &&
              'message' in error
                ? String(error.message)
                : 'Something went wrong';

        toast.error(message);
}
       })

    const onSubmit: SubmitHandler<TLoginInput> = (formData) => {
        mutate(formData)
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-5'
        >

            {/* Email */}
            <Input
                placeholder='johndoe@gmail.com'
                name='email'
                id='email'
                label='Email Address'
                register={register}
                required={true}
                error={errors?.email?.message}
            />

            {/* Password */}
            <Input
                placeholder='Enter your password'
                name='password'
                id='password'
                label='Password'
                type='password'
                register={register}
                required
                error={errors?.password?.message}
            />

            <div className='w-full mt-2'>
                <Button
                    type='submit'
                    disabled={isPending}
                    label={isPending ? 'Logging In....' : 'Login'}
                />
            </div>

        </form>
    )
}

export default LoginForm
