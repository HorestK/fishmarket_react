export default function SearchBar(){
    return (
        <form onSubmit={(e) => {e.preventDefault()}}
              className='w-[350px] hidden lg:block'
        >
            <input type='text'
                   name='search_bar'
                   placeholder='Поиск снастей, удилищ, брендов...'
                   className='border border-[#1B4332] rounded p-2 w-full'
            />
        </form>
    )
}