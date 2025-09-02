export default function Button({type, onClick}){
    // Simple button component
    return (
        <button className="w-30 h-10 rounded-sm border" type={type} onClick={onClick}>{type}</button>
    )
}