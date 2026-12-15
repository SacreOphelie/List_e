"use client";

import {motion} from "motion/react";

/** @param {{ id?: string, children: import("react").ReactNode, footer?: import("react").ReactNode }} props */
export default function FrontPage({id = "",children,footer = <></>}){

    return(
      <div className="page" id={id || undefined}>
        <div className="papier">
          <div className="slide">
            <motion.div 
              className="wrapper" 
              initial={{opacity: 0, y: 50}} 
              animate={{opacity: 1, y: 0}} 
              transition={{duration: 0.5}}
            >
              {children}
            </motion.div>
          </div>
          {footer}
        </div>
    </div>
    )
}