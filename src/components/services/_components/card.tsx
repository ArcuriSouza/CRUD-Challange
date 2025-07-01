'use client'

import { Khula } from "next/font/google";
import Image from "next/image";

const khulaBold = Khula({ weight: '800', subsets: ['latin'] })

interface CardProps {
  image: string,
  title: string,
  description: string,
}

export default function Card({ image, title, description }: CardProps) {
  return (
    <div className="flex flex-col items-center gap-4" data-aos="fade-up">
      <div className="relative mx-auto w-40 h-40">
        <Image src={image} alt={`${title} Logo`} fill={true} />
      </div>

      <h1 className={`${khulaBold.className} text-4xl`}>{title}</h1>
      <p className="text-xl text-justify">{description}</p>
    </div>
  );
}
