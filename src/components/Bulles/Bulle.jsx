export default function Bulle({message="", couleur=""}){
    return(
        <div className="bulle">
            <p className={`message ${couleur}`} >{message}</p>
        </div>
    );
}