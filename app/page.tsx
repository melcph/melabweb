import Image from 'next/image'
import { motion } from "framer-motion"
import Footer from './footer/footer';
import Collaborations from './components/collaborations';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-6 lg:p-24">
      
      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
        <Image
          // className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70]"
          className="relative dark:drop-shadow-[0_0_8rem_#ffffff] dark:invert-0"
          src="/melab.png"
          // src={"/melab.svg"}
          alt="Multisensory Experience Lab Logo"
          width={180*2}
          height={37*2}
          priority
        />

      </div>
        <h1 className='m-3 text-2xl font-bold p-10'>
          Multisensory Experience Lab
        </h1>

        <div className='lg:max-w-5xl lg:w-full lg:mb-0'>
          <p className='mb-4'>
            The Multisensory Experience Lab (ME-Lab) is based at Aalborg University Copenhagen. Our work is centered on the use of multisensory technologies (e.g., virtual and augmented reality) and falls into three broad categories:
          </p>

          {/* Basic research, applied research, art and culture*/}
          <ul>
            <li className='mb-2'>
              <p>
                <b>Basic research</b> <br/> We aim to improve multisensory technology and understand its users (e.g. perception, cognition, and affect).
              </p>
            </li>
            <li className='mb-2'>
              <p>
                <b>Applied research</b> <br/> We assist and empower specific user groups by means of multisensory technology.
              </p>
            </li>
            <li className='mb-2'>
              <p>
                <b>Art and culture</b> <br/> We explore new forms of artistic  expression and preserve cultural heritage using multisensory technology.
              </p>
            </li> 
          </ul>
        </div>

        <Collaborations />

    <main className="py-10">

      <div>
        <h1 className='text-left text-lg font-semibold leading-8 text-gray-900 dark:text-white pb-5'>
          What do you want to know about us?
        </h1>
      </div>

      <div className="grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left">
        

        <a
          href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Projects{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Find out what projects we've been working on.
          </p>
        </a>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            People{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Find out who we are, and get to know us!
          </p>
        </a>

        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Contact{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Have any questions, or want to work with us? Hit us up.
          </p>
        </a>

      </div>


    </main>
      <Footer />
    </div>
  )
}
