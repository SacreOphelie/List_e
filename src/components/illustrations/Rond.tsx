import type {CSSProperties} from "react";

type Props = { className?: string; style?: CSSProperties };

export default function Rond({ className = "", style }: Props){
    return(
        <div className={`illu-rond illus ${className}`} style={style}>
            <svg id="rond" xmlns="http://www.w3.org/2000/svg" viewBox="170 0 510 450">
                <path d="M440.11,432.36c-101.67,9.97-205.79-45.75-246.81-140.17C122.8,126.9,289.89-9.01,449.8.47c58.85,2.32,117.6,22.97,160.64,63.6,149.8,153.2,25.05,352.63-169.58,368.23L440.11,432.36ZM379.58,34.89c-125.59,26.33-209.68,129.73-144.45,255.65,63.27,127.31,225.48,148.48,333.68,64.55,64.29-47.09,84.57-125.02,57-197.87-35.18-99.46-143.44-146.2-245.48-122.49L379.58,34.89Z"/>
            </svg>
        </div>
    )
}