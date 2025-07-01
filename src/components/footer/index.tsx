import { Khula } from "next/font/google";

const khulaBold = Khula({ weight: '800', subsets: ['latin'] })

export default function Footer() {
  return (
    <div className="text-center p-4">
      <h1 className={`${khulaBold.className} text-xxl text-white`}>
        Digital<span className="text-primary">Arcs</span>
      </h1>
    </div>
  );
}