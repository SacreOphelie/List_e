"use client";

import { useRouter, usePathname } from "next/navigation";
import Fleche from "@/components/illustrations/Fleche";
import {motion} from "motion/react";
import {links} from "@/lib/pages";
import {useScrollNavigation} from "@/hooks/useScrollNavigation";

/** @param {{ id?: string, children: import("react").ReactNode, footer?: import("react").ReactNode }} props */
export default function FrontPageScroll({id = "",children,footer = <></>}){
    const router = useRouter();
    const pathname = usePathname();

    const currentIndex = links.findIndex((link) => link.href === pathname);
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === links.length - 1;

    const nextPage = () => {
      if (!isLast) {
        router.push(links[currentIndex + 1].href);
      }
    };

    const previousPage = () => {
      if (!isFirst) {
        router.push(links[currentIndex - 1].href);
      }
    };

    useScrollNavigation({ onNext: nextPage, onPrevious: previousPage });

    return(
      <div className="page" id={id || undefined}>
        <div className="papier">
          <div className="slide">
            <div className="container-fleche">
              <div className="fleche-precedente" onClick={previousPage}>
                {!isFirst && <Fleche  />}
              </div>
              <div className="fleche-suivante" onClick={nextPage}>
                {!isLast && <Fleche  />}
              </div>
            </div>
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