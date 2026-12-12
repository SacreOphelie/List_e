"use client";

import Link from 'next/link';
import "@/styles/button.scss";

const Button = ({ text = "Bouton", url = "/", className = "primary-button", type = "submit",onClick = () => {}, }) => {
	if(url)
	{
		return (
            <div className={`button ${className}`}>
                <Link href={url}  onClick={onClick}>
                <p>{text}</p> 
                </Link>
            </div>
		);
	}else{
		return(
            <div className={`button ${className}`}>
                <button  type={type} onClick={onClick}>
                    <p>{text}</p> 
                </button>
            </div>
		)
	}
};

export default Button;