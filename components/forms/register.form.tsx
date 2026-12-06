
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import Input from '../common/ui/inputs/input'
import Button from '../common/ui/buttons/button'

import { TRegisterInput } from '@/types/auth.types'
import { registerSchema } from '@/schema/auth.schema'
import { register as registerUser } from '@/api/auth.api'

const RegisterForm = () => {

    const router = useRouter()

    const [profileImage, setProfileImage] = useState<File | null>(null)

    // React Hook Form
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm<TRegisterInput>({
        defaultValues: {
            full_name: '',
            email: '',
            password: '',
            c_password: '',
            phone: '',
            role: 'patient',

            date_of_birth: '',
            gender: '',
            blood_group: '',
            address: '',
            emergency_contact: '',

            category: '',
            qualification: '',
            license_number: '',
            experience: undefined,
        },
        resolver: yupResolver(registerSchema),
        mode: 'all'
    })

    // Watch selected role
    const selectedRole = watch('role')

    // Register mutation
    const { mutate, isPending } = useMutation({
        mutationFn: registerUser,

        onSuccess: (response) => {
            toast.success(
                response.message || 'Registration successful!'
            )

            router.push('/login')
        },

        onError: (error: unknown) => {
            const message =
                typeof error === 'object' && error !== null && 'message' in error
                    ? String(error.message)
                    : 'Registration failed. Please try again.'

            toast.error(message)
        }
    })

    // Form Submit
    const onSubmit = (data: TRegisterInput) => {

        const formData = new FormData()

        // COMMON FIELDS
        formData.append('full_name', data.full_name)
        formData.append('email', data.email)
        formData.append('password', data.password)
        formData.append('phone', data.phone || '')
        formData.append('role', data.role)

        // PATIENT FIELDS
        if (data.role === 'patient') {

            formData.append('date_of_birth', data.date_of_birth || '')
            formData.append('gender', data.gender || '')
            formData.append('blood_group', data.blood_group || '')
            formData.append('address', data.address || '')
            formData.append('emergency_contact', data.emergency_contact || '')

        }

        // DOCTOR FIELDS
        if (data.role === 'doctor') {

            formData.append('category', data.category || '')
            formData.append('qualification', data.qualification || '')
            formData.append('license_number', data.license_number || '')
            formData.append('experience', String(data.experience ?? 0))

        }

        // PROFILE IMAGE
        if (profileImage) {
            formData.append('profile_image', profileImage)
        }

        // API CALL
        mutate(formData)
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-3'
        >

            {/* COMMON FIELDS */}

            <Input
                register={register}
                id='full_name'
                label='Full Name'
                name='full_name'
                placeholder='Enter your full name'
                required
                error={errors?.full_name?.message}
            />

            <Input
                register={register}
                id='email'
                label='Email'
                name='email'
                type='email'
                placeholder='example@gmail.com'
                required
                error={errors?.email?.message}
            />

            <Input
                register={register}
                id='password'
                label='Password'
                name='password'
                type='password'
                placeholder='Enter password'
                required
                error={errors?.password?.message}
            />

            <Input
                register={register}
                id='c_password'
                label='Confirm Password'
                name='c_password'
                type='password'
                placeholder='Retype your password'
                required
                error={errors?.c_password?.message}
            />

            <Input
                register={register}
                id='phone'
                label='Phone'
                name='phone'
                placeholder='9841234567'
                error={errors?.phone?.message}
            />

            {/* ROLE SELECTION */}

            <div className='flex flex-col gap-1'>

                <label htmlFor='role' className='font-medium text-sm'>
                    Register As
                </label>

                <select
                    id='role'
                    {...register('role')}
                    className='border border-gray-300 rounded-md p-2 w-full'
                >
                    <option value='patient'>Patient</option>
                    <option value='doctor'>Doctor</option>
                    <option value='receptionist'>Receptionist</option>
                </select>

                {errors.role && (
                    <p className='text-red-500 text-sm'>
                        {errors.role.message}
                    </p>
                )}

            </div>

            {/* PATIENT FIELDS */}

            {selectedRole === 'patient' && (

                <div className='flex flex-col gap-3'>

                    <h3 className='font-semibold text-gray-700'>
                        Patient Information
                    </h3>

                    <Input
                        register={register}
                        id='date_of_birth'
                        label='Date of Birth'
                        name='date_of_birth'
                        type='date'
                        placeholder='Select date of birth'
                        required
                        error={errors?.date_of_birth?.message}
                    />

                    <div className='flex flex-col gap-1'>

                        <label htmlFor='gender' className='text-sm font-medium'>
                            Gender
                        </label>

                        <select
                            id='gender'
                            {...register('gender')}
                            className='border border-gray-300 rounded-md p-2'
                        >
                            <option value=''>Select Gender</option>
                            <option value='male'>Male</option>
                            <option value='female'>Female</option>
                            <option value='other'>Other</option>
                        </select>

                        {errors.gender && (
                            <p className='text-red-500 text-sm'>
                                {errors.gender.message}
                            </p>
                        )}

                    </div>

                    <div className='flex flex-col gap-1'>

                        <label htmlFor='blood_group' className='text-sm font-medium'>
                            Blood Group
                        </label>

                        <select
                            id='blood_group'
                            {...register('blood_group')}
                            className='border border-gray-300 rounded-md p-2'
                        >
                            <option value=''>Select Blood Group</option>

                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}

                        </select>

                        {errors.blood_group && (
                            <p className='text-red-500 text-sm'>
                                {errors.blood_group.message}
                            </p>
                        )}

                    </div>

                    <Input
                        register={register}
                        id='address'
                        label='Address'
                        name='address'
                        placeholder='Enter your address'
                        required
                        error={errors?.address?.message}
                    />

                    <Input
                        register={register}
                        id='emergency_contact'
                        label='Emergency Contact'
                        name='emergency_contact'
                        placeholder='Enter emergency contact'
                        required
                        error={errors?.emergency_contact?.message}
                    />

                </div>
            )}

            {/* DOCTOR FIELDS */}

            {selectedRole === 'doctor' && (

                <div className='flex flex-col gap-3'>

                    <h3 className='font-semibold text-gray-700'>
                        Doctor Information
                    </h3>

                    <Input
                        register={register}
                        id='category'
                        label='Doctor Category ID'
                        name='category'
                        placeholder='Enter doctor category ID'
                        required
                        error={errors?.category?.message}
                    />

                    <Input
                        register={register}
                        id='qualification'
                        label='Qualification'
                        name='qualification'
                        placeholder='MBBS, MD, etc.'
                        required
                        error={errors?.qualification?.message}
                    />

                    <Input
                        register={register}
                        id='license_number'
                        label='License Number'
                        name='license_number'
                        placeholder='Enter license number'
                        required
                        error={errors?.license_number?.message}
                    />

                    <Input
                        register={register}
                        id='experience'
                        label='Experience (Years)'
                        name='experience'
                        type='number'
                        placeholder='Enter years of experience'
                        error={errors?.experience?.message}
                    />

                    <p className='text-xs text-gray-500'>
                        Your doctor account will require admin approval
                        before you can access the system.
                    </p>

                </div>
            )}

            {/* PROFILE IMAGE */}

            <div className='flex flex-col gap-1'>

                <label
                    htmlFor='profile_image'
                    className='font-medium text-sm'
                >
                    Profile Image
                </label>

                <input
                    id='profile_image'
                    type='file'
                    accept='image/png,image/jpeg,image/jpg,image/webp,image/svg+xml'
                    onChange={(e) => {
                        setProfileImage(e.target.files?.[0] || null)
                    }}
                    className='border border-gray-300 rounded-md p-2 w-full'
                />

            </div>

            {/* SUBMIT BUTTON */}

            <div className='w-full mt-3'>

                <Button
                    type='submit'
                    label={isPending ? 'Creating Account...' : 'Create Account'}
                />

            </div>

        </form>
    )
}

export default RegisterForm
