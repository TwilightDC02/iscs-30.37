export default function Button({type}){
    return (
        <button className="w-30 h-10 rounded-sm border" type={type}>{type}</button>
    )
}