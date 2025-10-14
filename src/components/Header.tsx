"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import Headerjson from "./json/Header.json"
const Header = () => {
    const [select, setselect] = useState<number>(0)
    const cart = [
        {
            img:"/svg/cart.svg",
            value:"1"
        },
        {
            img:"/svg/notification.svg",
            value:"3"
        },
        {
            img:"/svg/user.svg",
            value:""
        }
    ]
    return (
        <>
            <header className="container">
                <div className="flex justify-between items-center py-[24px]">
                    <Image alt='logo' src={"/images/logo.png"} width={133} height={28} />
                    <div className="flex bg-[#FFFFFF0D] px-[32px] py-[14px] border border-[#DDDDDD66] rounded-[110px] max-w-[493px] w-full bg- justify-between items-center ">
                        {Headerjson.path.map((item:{title:string,path:string}, index:number) => {
                            return (
                                <>
                                    <Link onClick={() => setselect(index)} key={index} href={item.path}>
                                        <h1
                                            className={`font-inter font-medium text-[20px] ${select === index  ? "text-orange" : "text-white"
                                                }`}
                                        >
                                            {item.title}
                                        </h1>
                                    </Link>
                                </>
                            );
                        })}
                    </div>
                    <div className="max-w-[154px] w-full flex justify-between items-center">
                        {
                            cart.map((item:{img:string,value:string},index:number)=>(
                        <div key={index} className="w-[42px] h-[42px] flex justify-center items-center relative  bg-[#FFFFFF1A] rounded-[50px]">
                            {
                                item.value&&
                                <span className='w-[14px] h-[14px] rounded-[30px] text-[11px] flex justify-center items-center bg-[#E90F0F] absolute -top-[5px] left-[29px]'>{item.value}</span>
                            }
                            
                            <Image src={item.img} width={22} height={22} alt="svg" />
                        </div>
                            ))
                        }
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header 