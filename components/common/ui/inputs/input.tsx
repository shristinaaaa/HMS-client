import { FieldValues, Path, UseFormRegister } from "react-hook-form";
import { LuAsterisk } from "react-icons/lu";

interface IProps<T extends FieldValues> {
    name: Path<T>;//checks whether the name of field exists in the form interface.
    id: string;
    label: string;
    placeholder: string;
    type?: 'text' | 'password' | 'number' | 'date' | 'email' | 'file'
    required?: boolean;
    register: UseFormRegister<T>;
    error?: string;
    multiline?: boolean;
}

function Input<T extends FieldValues>(
    {
        multiline,
        error,
        register,
        required = false,
        type = 'text',
        placeholder,
        label,
        id,
        name
    }: IProps<T>
) {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            <div className="flex items-center gap-1">
                <label
                    className="text-sm text-slate-700 font-semibold"
                    htmlFor={id}
                >
                    {label}
                </label>

                {required && (
                    <LuAsterisk size={12} className="text-red-500" />
                )}
            </div>

            {multiline ? (
                <textarea
                    {...register(name)}
                    className={`w-full min-h-32 border bg-white py-3 px-3 text-sm text-slate-700 rounded-lg transition-all duration-200 placeholder:text-slate-400 ${
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                            : 'border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
                    }`}
                    placeholder={placeholder}
                    id={id}
                />
            ) : (
                <input
                    className={`w-full border bg-white py-3 px-3 text-sm text-slate-700 rounded-lg transition-all duration-200 placeholder:text-slate-400 ${
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                            : 'border-slate-200 hover:border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
                    }`}
                    {...register(name)}
                    placeholder={placeholder}
                    id={id}
                    type={type}
                />
            )}

            <small className="text-red-500 min-h-4 text-xs -mt-0.5"></small>
        </div>
    );
}

export default Input;