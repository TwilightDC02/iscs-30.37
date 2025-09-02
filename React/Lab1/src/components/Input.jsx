export default function Input({name, type, placeholder, value, onChange}){
    return (
        <input 
            className="m-2 w-80 h-10 pl-2 border" 
            name={name}
            type={type} 
            placeholder={placeholder} 
            value={value} 
            onChange={onChange}  
        />
    )
}