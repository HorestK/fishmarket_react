export default function SubmitButton({className = '', ...props}){
    return (
        <input type='submit'
               className={`bg-sky-600 
                            text-white 
                            rounded 
                            text-xs 
                            py-2 
                            px-4 
                            font-bold 
                            hover:cursor-pointer 
                            ${className}
                            `}
               {...props}
        />
    )
}