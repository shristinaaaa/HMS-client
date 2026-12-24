interface IProps {
    label?: string,
    type?: 'reset' | 'submit' | 'button'
    disabled?: boolean
    onClick?:()=>void
}

const Button = ({
    label = 'Button',
    type = 'button',
    disabled = false,
    onClick
}: IProps) => {
    return (
        <button
            onClick={onClick}
            className='transition-all duration-300 cursor-pointer py-3.5 px-5 w-full bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold rounded-lg shadow-md shadow-teal-600/15 disabled:cursor-not-allowed disabled:bg-teal-300 disabled:shadow-none'
            type={type}
            disabled={disabled}
        >
            {label}
        </button>
    )
}

export default Button