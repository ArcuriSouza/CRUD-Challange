import type { Metadata } from 'next';

import 'aos/dist/aos.css';

import Header from '@/components/header';
import Questions from '@/components/questions';
import Services from '@/components/services';
import World from '@/components/world';

export const metadata: Metadata = {
  title: 'DigitalArcs - Amplie sua cidade',
  description: 'Cidade RP, Criar site para cidade RP, Desenvolver de GTA, Desenvolvedor de GTA RP, Desenvolvedor de Cidade de GTA RP, Desenvolvedor de Cidade RP',
}

export default function Home() {
  return (
    <>
      <Header />

      <World />

      <Services />

      <Questions />
    </>
  );
}
