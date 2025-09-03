export default function Input({name, type, placeholder, value, onChange, ...rest}){
    return (
        <input 
            className="m-2 w-80 h-10 pl-2 border" 
            name={name} // Identifies the input field that is being updated
            type={type} // Specifies input type
            placeholder={placeholder} // Better visuals
            value={value} // Sets value of the field
            onChange={onChange} // Event handler
            {...rest} // Additional props  
        />
    )
}