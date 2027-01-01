
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation, useQuery } from '@tanstack/react-query'
import toast from 'react-hot-toast'

import Input from '../common/ui/inputs/input'
import Button from '../common/ui/buttons/button'

import { TRegisterInput } from '@/types/auth.types'
import { registerSchema } from '@/schema/auth.schema'
import { register as registerUser } from '@/api/auth.api'
import { getAllDoctorCategories } from '@/api/doctorcategory.api'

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

    // Fetch doctor categories from database
    const {
        data: categories = [],
        isLoading: isLoadingCategories,
        isError: isCategoryError
    } = useQuery({
        queryKey: ['doctor-categories'],
        queryFn: getAllDoctorCategories,
        enabled: selectedRole === 'doctor'
    })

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

            // Send selected category MongoDB ID
            formData.append('category', data.category || '')
            formData.append('qualification', data.qualification || '')
            formData.append('license_number', data.license_number || '')

            // Experience is optional
            if (
                data.experience !== undefined &&
                data.experience !== null
            ) {
                formData.append('experience', String(data.experience))
            }

        }

        // PROFILE IMAGE (OPTIONAL)
        if (profileImage) {
            formData.append('profile_image', profileImage)
        }

        // API CALL
        mutate(formData)
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-5'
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
                label='Email Address'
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
                label='Phone Number'
                name='phone'
                placeholder='9841234567'
                error={errors?.phone?.message}
            />

            {/* ROLE SELECTION */}

            <div className='flex flex-col gap-2'>

                <label
                    htmlFor='role'
                    className='font-semibold text-sm text-slate-700'
                >
                    Register As <span className='text-red-500'>*</span>
                </label>

                <select
                    id='role'
                    {...register('role')}
                    className='border border-slate-200 bg-white text-slate-700 rounded-lg p-3 w-full text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all'
                >
                    <option value='patient'>Patient</option>
                    <option value='doctor'>Doctor</option>
                </select>

                {errors.role && (
                    <p className='text-red-500 text-xs'>
                        {errors.role.message}
                    </p>
                )}

            </div>

            {/* PATIENT FIELDS */}

            {selectedRole === 'patient' && (

                <div className='flex flex-col gap-5 bg-teal-50/70 border border-teal-100 rounded-xl p-4 sm:p-5'>

                    <div className='border-b border-teal-100 pb-3'>

                        <h3 className='font-bold text-teal-800 text-base'>
                            Patient Information
                        </h3>

                        <p className='text-xs text-slate-500 mt-1'>
                            Please provide your personal and medical information.
                        </p>

                    </div>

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

                    {/* GENDER */}

                    <div className='flex flex-col gap-2'>

                        <label
                            htmlFor='gender'
                            className='text-sm font-semibold text-slate-700'
                        >
                            Gender <span className='text-red-500'>*</span>
                        </label>

                        <select
                            id='gender'
                            {...register('gender')}
                            className='border border-slate-200 bg-white text-slate-700 rounded-lg p-3 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
                        >
                            <option value=''>Select Gender</option>
                            <option value='male'>Male</option>
                            <option value='female'>Female</option>
                            <option value='other'>Other</option>
                        </select>

                        {errors.gender && (
                            <p className='text-red-500 text-xs'>
                                {errors.gender.message}
                            </p>
                        )}

                    </div>

                    {/* BLOOD GROUP */}

                    <div className='flex flex-col gap-2'>

                        <label
                            htmlFor='blood_group'
                            className='text-sm font-semibold text-slate-700'
                        >
                            Blood Group <span className='text-red-500'>*</span>
                        </label>

                        <select
                            id='blood_group'
                            {...register('blood_group')}
                            className='border border-slate-200 bg-white text-slate-700 rounded-lg p-3 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
                        >
                            <option value=''>Select Blood Group</option>

                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}

                        </select>

                        {errors.blood_group && (
                            <p className='text-red-500 text-xs'>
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

                <div className='flex flex-col gap-5 bg-teal-50/70 border border-teal-100 rounded-xl p-4 sm:p-5'>

                    <div className='border-b border-teal-100 pb-3'>

                        <h3 className='font-bold text-teal-800 text-base'>
                            Doctor Information
                        </h3>

                        <p className='text-xs text-slate-500 mt-1'>
                            Please provide your professional details.
                        </p>

                    </div>

                    {/* DOCTOR CATEGORY */}

                    <div className='flex flex-col gap-2'>

                        <label
                            htmlFor='category'
                            className='text-sm font-semibold text-slate-700'
                        >
                            Doctor Category <span className='text-red-500'>*</span>
                        </label>

                        <select
                            id='category'
                            {...register('category')}
                            disabled={isLoadingCategories || isCategoryError}
                            className='border border-slate-200 bg-white text-slate-700 rounded-lg p-3 w-full text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all disabled:bg-slate-100 disabled:cursor-not-allowed'
                        >
                            <option value=''>
                                {isLoadingCategories
                                    ? 'Loading categories...'
                                    : isCategoryError
                                        ? 'Unable to load categories'
                                        : 'Select Doctor Category'}
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category._id}
                                    value={category._id}
                                >
                                    {category.name}
                                </option>
                            ))}

                        </select>

                        {errors.category && (
                            <p className='text-red-500 text-xs'>
                                {errors.category.message}
                            </p>
                        )}

                        {isCategoryError && (
                            <p className='text-red-500 text-xs'>
                                Could not fetch doctor categories. Please refresh and try again.
                            </p>
                        )}

                        {!isLoadingCategories && !isCategoryError && categories.length === 0 && (
                            <p className='text-amber-600 text-xs'>
                                No doctor categories available. Please contact the administrator.
                            </p>
                        )}

                    </div>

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
                        label='Experience (Years) (Optional)'
                        name='experience'
                        type='number'
                        placeholder='Enter years of experience'
                        error={errors?.experience?.message}
                    />

                    <div className='bg-white border border-teal-100 rounded-lg p-3'>

                        <p className='text-xs text-teal-800 leading-relaxed'>
                            Your doctor account will require admin approval
                            before you can access the system.
                        </p>

                    </div>

                </div>
            )}

            {/* PROFILE IMAGE */}

            <div className='flex flex-col gap-2'>

                <label
                    htmlFor='profile_image'
                    className='font-semibold text-sm text-slate-700'
                >
                    Profile Image <span className='text-slate-400 font-normal'>(Optional)</span>
                </label>

                <input
                    id='profile_image'
                    type='file'
                    accept='image/png,image/jpeg,image/jpg,image/webp,image/svg+xml'
                    onChange={(e) => {
                        setProfileImage(e.target.files?.[0] || null)
                    }}
                    className='border border-slate-200 bg-white rounded-lg p-3 w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-teal-50 file:text-teal-700 file:font-semibold hover:file:bg-teal-100 transition-all'
                />

            </div>

            {/* SUBMIT BUTTON */}

            <div className='w-full mt-2'>

                <Button
                    type='submit'
                    label={isPending ? 'Creating Account...' : 'Create Account'}
                    disabled={isPending}
                />

            </div>

        </form>
    )
}

export default RegisterForm
