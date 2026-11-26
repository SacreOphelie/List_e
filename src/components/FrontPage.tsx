"use client";

import { useRouter } from "next/navigation";
import Fleche from "@/components/illustrations/Fleche";
import { useState,useEffect } from "react";

export default function FrontPage({id,children, suivant="/page-suivante"}: {id?: string; children: React.ReactNode; suivant?: string}){
    const router = useRouter();

    const nextPage = () => {
        router.push(suivant);
    };

    return(
        <div className="page" id={id}>
      <div className="papier">
        <div className="slide">
          <Fleche onClick={nextPage} />
          <div className="wrapper">
            {children}
          </div>
        </div>
      </div>
    </div>
    )
}