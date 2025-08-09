import Image from 'next/image';

export default function Home() {
  import Link from "next/link";

  interface Post {
    title: string;
    excerpt: string;
    slug: string;
  }
  
  const posts: Post[] = [
    {
      title: "Manifeste pour une société juste",
      excerpt: "Réflexions sur la justice sociale et l'égalité.",
      slug: "#",
    },
    {
      title: "Débat : le travail et l'avenir de l'emploi",
      excerpt: "Quel avenir pour le travail face à l'automatisation ?",
      slug: "#",
    },
    {
      title: "L'écologie et le socialisme",
      excerpt: "Penser une transition écologique solidaire.",
      slug: "#",
    },
  ];
  
  export default function Home() {
    const year = new Date().getFullYear();
    return (
      <div className="min-h-screen bg-neutral-100 text-black dark:bg-neutral-900 dark:text-white">
        <header className="p-4 border-b border-black dark:border-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <a href="#" className="font-black tracking-widest text-2xl">
            <span className="px-1 py-0.5 bg-rose-600 text-white">SOCIALISME</span>{" "}
            EN DÉBAT
          </a>
          <nav className="flex flex-wrap gap-4 text-sm uppercase">
            <a href="#" className="hover:underline">Accueil</a>
            <a href="#" className="hover:underline">Articles</a>
            <a href="#" className="hover:underline">Manifeste</a>
            <a href="#" className="hover:underline">À propos</a>
          </nav>
        </header>
        <main className="p-4 md:p-8">
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4 uppercase">Articles récents</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.title} className="border border-black dark:border-white p-4 flex flex-col gap-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-sm flex-grow">{post.excerpt}</p>
                  <a href={post.slug} className="self-start text-sm underline">Lire la suite</a>
                </article>
              ))}
            </div>
          </section>
          <section className="border-t border-black dark:border-white pt-8">
            <h2 className="text-xl font-bold mb-4 uppercase">Manifeste</h2>
            <p className="max-w-prose text-sm leading-relaxed">
              Socialisme en Débat est un espace de réflexion et d'échanges pour construire un avenir solidaire et juste. Nous défendons des valeurs d’égalité, de liberté et d’émancipation. Rejoignez la conversation et partagez vos idées pour faire avancer le débat.
            </p>
          </section>
        </main>
        <footer className="mt-8 p-4 border-t border-black dark:border-white text-xs text-center">
          &copy; {year} Socialisme en Débat — Tous droits réservés.
        </footer>
      </div>
    );
  }
    return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">app/page.tsx</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{' '}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>

      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
        <Image
          className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        />
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left">
        <a
          href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Docs{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Find in-depth information about Next.js features and API.
          </p>
        </a>

        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Learn{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Learn about Next.js in an interactive course with&nbsp;quizzes!
          </p>
        </a>

        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Templates{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Explore the Next.js 13 playground.
          </p>
        </a>

        <a
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Deploy{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Instantly deploy your Next.js site to a shareable URL with Vercel.
          </p>
        </a>
      </div>
    </main>
  );
}
