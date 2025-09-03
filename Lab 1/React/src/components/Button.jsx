export default function Button({type, onClick, children}){
    // Simple button component
    return (
        <button className="w-30 h-10 rounded-sm border" type={type} onClick={onClick}>{children}</button>
    )
}