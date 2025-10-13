"use client";

import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import Headerjson from "./json/Header.json"
const Header = () => {
    const [select, setselect] = useState<Number>()
    return (
        <>
            <header className="container">
                <div className="flex justify-between items-center">
                    <Image alt='logo' src={"/images/logo.png"} width={133} height={28} />
                    <div className="flex bg-[#FFFFFF0D] px-[32px] py-[14px] border border-[#DDDDDD66] rounded-[110px] max-w-[493px] w-full bg- justify-between items-center ">
                        {Headerjson.path.map((item:any, index:Number) => {
                            return (
                                <>
                                    <Link onClick={() => setselect(index)} key={item+index} href={item.path}>
                                        <h1
                                            className={`font-inter font-medium text-[20px] ${select === index ? "text-orange" : "text-white"
                                                }`}
                                        >
                                            {item.title}
                                        </h1>
                                    </Link>
                                </>
                            );
                        })}
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header 