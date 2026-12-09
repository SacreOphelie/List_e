"use client";

import Link from 'next/link';
import "@/styles/button.scss";

type ButtonProps = {
  text?: string;
  url?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const Button = ({ text = "Bouton", url = "/", className = "primary-button", type = "submit",onClick = () => {}, }: ButtonProps) => {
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