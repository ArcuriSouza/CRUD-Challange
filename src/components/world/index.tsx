'use client'

import Image from 'next/image';
import { Khula } from "next/font/google";
import { useEffect } from 'react';
import AOS from 'aos';

import BackgroundImage from '@@/world_background.jpg'

import ActionButton from '../actionButton';

const khulaBold = Khula({ weight: '800', subsets: ['latin'] })

export default function World() {

  useEffect(() => {
    AOS.init({ throttleDelay: 200 });
  }, []);

  return (
    <div
      className="bg-black"
      style={{ background: `no-repeat center url(${BackgroundImage.src})`, backgroundSize: 'cover' }}
    >
      <div
        className="lg:grid max-lg:space-y-14 max-lg:text-center items-center py-20 lg:pb-30"
        data-aos="fade-right"
        data-aos-duration="2000"
      >
        <Image className='w-[50%] min-w-80 max-w-120 col-span-2 lg:col-span-1 max-lg:mx-auto lg:ml-auto lg:mr-20' src='/Globo.webp' alt="Planeta Tecnológico" width={0} height={0} />

        <div className='max-lg:mx-auto'>
          <h1 className={`${khulaBold.className} text-3xl md:text-5xl xl:text-6xl leading-16 text-white font-bold -mt-6`}>
            Atinja o <span className="text-primary">mundo inteiro!</span>
          </h1>

          <p className='text-white text-xl md:text-3xl md:leading-10'>
            Com um site profissional, sua <br/>
            comunidade ganha visibilidade <br/>
            global, atraindo jogadores não só do <br/>
            Brasil, mas de todos os cantos do <br/>
            planeta. Expanda seus horizontes e <br/>
            faça sua cidade ser reconhecida <br/>
            internacionalmente.
          </p>
        </div>

        <div className='col-span-2 mx-auto mt-20'>
          <ActionButton />
        </div>
      </div>
    </div>
  );
}
