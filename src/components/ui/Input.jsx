export default function Input({className = '', ...props}){
    return (
        <input className={`border border-gray-500 rounded-xl py-2 px-4 text-xs ${className}`}
               {...props}
        />
    )
}