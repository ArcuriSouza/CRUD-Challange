'use client'

import { Khula } from "next/font/google";
import { useState } from "react";

import BackgroundImage from '@@/world_background.jpg'

const khulaBold = Khula({ weight: '800', subsets: ['latin'] })

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import Footer from "../footer";

interface QuestionProps {
  question: string,
  answer: string,
}

interface QuestionItemProps {
  question: QuestionProps,
  key: number,
}

const questions: QuestionProps[] = [
  {
    question: 'Preciso ter CNPJ para criar um site?',
    answer: 'Não! Você pode ter um site como Pessoa Física, utilizando apenas o seu CPF. Sem burocracia, sem complicação. Focamos no que importa: criar um site incrível para sua cidade de GTA RP!'
  },
  {
    question: 'Quais são os tipos de site criados?',
    answer: 'Criamos Landing Pages, One Pages, Sites Institucionais e até Portais de Notícias. Cada projeto é feito sob medida para atender às necessidades da sua cidade de GTA RP'
  },
  {
    question: 'Quantas alterações posso solicitar em meu site antes de tê-lo aprovado?',
    answer: 'Você terá direito a até 5 alterações em massa para ajustar o site até que ele fique 100% do seu jeito. Nosso objetivo é garantir que sua cidade de GTA RP tenha um site que reflita exatamente o que você imaginou'
  },
  {
    question: 'Após aprovação, ainda poderei fazer alterações no meu site?',
    answer: 'Sim! Após a aprovação, oferecemos serviços de manutenção para ajustes adicionais, com um custo justo e transparente. Assim, seu site sempre estará atualizado e alinhado com as necessidades da sua cidade de GTA RP.'
  },
  {
    question: 'Quantas páginas posso ter no meu site?',
    answer: 'Cada plano oferece uma quantidade específica de páginas, mas você pode aumentar esse número conforme sua necessidade, com um valor adicional. Assim, seu site cresce junto com a sua cidade de GTA RP'
  },
  {
    question: 'Após a criação do site, eu terei que pagar alguma mensalidade?',
    answer: 'Sim, para manter seu site online, são necessários serviços como registro de domínio e hospedagem, que geram custos recorrentes. Esses custos são essenciais para qualquer site, independentemente de onde seja hospedado. Oferecemos suporte para configurar esses serviços, mas você pode gerenciá-los por conta própria se preferir'
  },
]

export default function Questions() {
  return (
    <div
      id="questions"
      className="bg-black pt-20 text-center"
      style={{ background: `no-repeat url(${BackgroundImage.src})`, backgroundSize: 'cover' }}
    >
      <h1 className={`${khulaBold.className} text-3xl sm:text-4xl md:text-5xl leading-16 text-white font-bold -mt-6`}>
        Perguntas Frequentes
      </h1>

      <div className="w-3/4 lg:w-1/2 mx-auto text-white text-left mt-12" data-aos="fade-right">
        {questions.map((question, index) => (
          <QuestionItem
            key={index}
            question={question}
          />
        ))}
      </div>

      <div className="pt-10">
        <Footer />
      </div>
    </div>
  );
}

const QuestionItem = ({ question }: QuestionItemProps) => {
  const [opened, setOpened] = useState<boolean>(false);

  return (
    <div className="border border-white p-6">
      <button className="flex items-center text-left gap-5 w-full hover:cursor-pointer" onClick={() => setOpened(!opened)}>
        <FontAwesomeIcon className="!text-2xl" icon={opened ? faMinus : faPlus } color="white" />

        <p className="text-2xl">{question.question}</p>
      </button>

      {opened && (
        <p className="mt-6 text-gray-300 text-xl">{question.answer}</p>
      )}
    </div>
  )
}
