export default function Button({className, type, onClick, children, ...rest}){
    // Simple button component
    return (
        <button className={className} type={type} onClick={onClick} {...rest}>{children}</button>
    )
}