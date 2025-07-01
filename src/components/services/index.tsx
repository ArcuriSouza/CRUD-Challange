import SEOIcon from '@@/icons/seo_icon.svg'
import EntregaIcon from '@@/icons/entrega.svg'
import MobileIcon from '@@/icons/mobile.svg'
import CheckIcon from '@@/icons/check.svg'
import FlashIcon from '@@/icons/flash.svg'
import DiscordIcon from '@@/icons/discord.svg'
import VipIcon from '@@/icons/vip.svg'
import LojaIcon from '@@/icons/loja.svg'
import FivemIcon from '@@/icons/fivem.svg'

import ActionButton from '../actionButton';
import Card from "./_components/card";


const services = [
  {
    image: SEOIcon,
    title: 'SEO Otimizada',
    description: 'Garantimos que sua cidade apareça nas primeiras posições do Google, atraindo mais jogadores e aumentando a visibilidade da sua comunidade'
  },
  {
    image: EntregaIcon,
    title: 'Entrega Rápida',
    description: 'Com anos de experiência em desenvolvimento de sites, entregamos seu projeto no prazo, sem abrir mão do alto padrão que sua cidade merece'
  },
  {
    image: MobileIcon,
    title: 'Site Responsivo',
    description: 'Seu site vai funcionar perfeitamente em celulares, tablets, notebooks e desktops, garantindo a melhor experiência para todos os jogadores da sua cidade'
  },
  {
    image: CheckIcon,
    title: 'Entrega Garantida',
    description: 'Com um processo organizado e eficiente, garantimos pontualidade e qualidade em todos os projetos. Sua cidade em boas mãos, do início ao fim'
  },
  {
    image: FlashIcon,
    title: 'Sites rápidos',
    description: 'Integramos o seu discord no site para direcionar os jogadores diretamente ao seu servidor no Discord, aumentando o engajamento da comunidade'
  },
  {
    image: DiscordIcon,
    title: 'Seu Discord',
    description: 'Integramos o seu discord no site para direcionar os jogadores diretamente ao seu servidor no Discord, aumentando o engajamento da comunidade'
  },
  {
    image: VipIcon,
    title: 'Benefícios',
    description: 'Criamos uma seção exclusiva para mostrar todas as vantagens do VIP, aumentando o interesse dos jogadores e impulsionando as assinaturas'
  },
  {
    image: LojaIcon,
    title: 'Loja Integrada',
    description: 'Integramos o site com a loja da sua cidade, facilitando o acesso dos jogadores e aumentando as oportunidades de negócios no seu RP'
  },
  {
    image: FivemIcon,
    title: 'SEO Otimizada',
    description: 'Incluímos um botão de conexão rápida no site, permitindo que os usuários acessem sua cidade de GTA RP com apenas um clique. Facilidade e praticidade para sua comunidade'
  },
]

export default function Services() {
  return (
    <div
      id="services"
      className="bg-light-secondary text-center py-20 relative"
    >
      <div className="md:grid md:grid-cols-2 xl:md:grid-cols-3 w-3/5 mx-auto gap-20">
        {services.map((e, i) => (
          <Card
            key={i}
            image={e.image}
            title={e.title}
            description={e.description}
          />
        ))}
      </div>


      <div className='col-span-2 mx-auto mt-20'>
        <ActionButton />
      </div>
    </div>
  );
}