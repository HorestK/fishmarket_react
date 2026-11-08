export const handleInput = (e) => {
    const name = e.target.name
    const value = e.target.value

    return {[name]: value}
}