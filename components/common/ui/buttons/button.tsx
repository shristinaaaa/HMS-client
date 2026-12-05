
interface IProps{
    label?:string,
    type?:'reset'|'submit'|'button'
    disabled?:boolean
}

const Button=({label='Button',type='button',disabled=false}:IProps)=>{
    return(
        <button
        className=' transition-all duration-300 cursor-pointer py-3 w-full bg-teal-500 hover:bg-teal-600
             active:bg-teal-700 text-white font-bold rounded-sm disabled:cursor-not-allowed disabled:bg-teal-300'
            type={type}
            disabled={disabled}
        >
            {label}
        </button>
    )
}

export default Button