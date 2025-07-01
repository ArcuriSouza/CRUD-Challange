import Image from 'next/image';
import Link from 'next/link';
import { Khula } from "next/font/google";

import BackgroundImage from '@@/home_background.webp'

import ActionButton from '../actionButton';

const khulaBold = Khula({ weight: '800', subsets: ['latin'] })

export default function Header() {
  return (
    <div
      className="min-h-screen px-0 md:px-20 max-lg:!bg-center border-2 border-b-primary"
      style={{ background: `no-repeat url(${BackgroundImage.src})`, backgroundSize: 'cover' }}
    >
      <div className="flex justify-center lg:justify-end">
        <ul className="list-none text-white flex gap-12 mt-6 text-2xl sm:text-3xl lg:text-4xl">
          <li><Link className='hover:underline' href="/">Home</Link></li>
          <li><Link className='hover:underline' href="#services">Serviços</Link></li>
          <li><Link className='hover:underline' href="#questions">Dúvidas</Link></li>
        </ul>
      </div>

      <Action />
    </div>
  );
}

const Action = () => {
  return (
    <div className='px-10 lg:px-30'>
      <div className="flex gap-4 max-lg:justify-center mt-30 md:mt-40">
        <Image src='/Logo.webp' className='w-25 h-20 md:w-40 md:h-30' alt="Digital Arc Logo" width={0} height={0} />

        <Image src='/FiveM_Logo.webp' className='w-20 md:w-25' alt="Fivem Logo" width={0} height={0}  />
      </div>

      <div className='mt-12 max-lg:text-center space-y-4 max-lg:px-4'>
        <h1
          className={`${khulaBold.className} text-3xl md:text-5xl 2xl:text-6xl lg:leading-16 text-white font-bold -mt-6 lg:w-2/3 xl:w-1/2`}
          style={{ textShadow: 'black 2px 2px 2px' }}
        >
          Expanda sua <span className="text-primary">cidade</span> e <span className="text-primary">atraia</span> mais jogadores
        </h1>

        <p
          className='text-white text-2xl md:text-3xl 2xl:text-4xl lg:leading-12 max-lg:text-center xl:w-1/2'
          style={{ textShadow: 'black 2px 2px 2px' }}
        >
          Ganhe visibilidade, organização e um toque
          único que vai colocar sua comunidade no
          topo da lista.
        </p>

        <div className='mt-8'>
          <ActionButton />
        </div>
      </div>
    </div>
  )
}
