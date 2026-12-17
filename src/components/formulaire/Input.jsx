import {useState} from "react";
import EyeVisible from "@/components/icones/EyeVisible";
import EyeHidden from "@/components/icones/EyeHidden";

export default function Input({ type, value, checked, onChange, error = false, ...props})
{
    const [passwordVisible, setPasswordVisible] = useState(false);

    const inputType = type === "password" && passwordVisible ? 'text' : type;
    return(
        <>  
            {/* Si le type est file le form-group est en display none */}
            <div className="form-column" style={{ display: type === "file" ? "none" : "flex" }}>
                <div className="form-group" >
                    <input
                        id="input"
                        type={inputType}
                        value={type !== "file" && type !== "checkbox" ? value : undefined}
                        checked={type === "checkbox" ? checked : undefined}
                        onChange={onChange}
                        className={error ? "input-error" : ""}
                        {...props}
                    />
                    {type === "password" && (
                        <div className="eye-mdp" onClick={() => setPasswordVisible(!passwordVisible)}>
                            {passwordVisible ? <EyeVisible /> : <EyeHidden />}
                        </div>
                    )}
                </div>
                {error && <p className="error-message">{error}</p>}
            </div>
        </>
        
    )
}