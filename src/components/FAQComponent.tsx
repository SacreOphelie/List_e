"use client";

import {useState} from "react";
import {motion , AnimatePresence} from "motion/react";

export default function FAQComponent({ question="", response="" }) {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <>
            <div className="question" onClick={() => setIsOpen(!isOpen)}>
                <p><span>{question}</span></p>
            </div>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, }}
                        animate={{ opacity: 1, height: "auto",}}
                        exit={{ opacity: 0, height: 0, }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="response"
                    >
                        <p>{response}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>

    )
}