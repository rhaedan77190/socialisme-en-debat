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
            Socialisme en Débat est un espace de réflexion et d'échanges pour construire un avenir solidaire et juste. Nous défendons des valeurs d’égalité, de liberté et démancipation. Rejoignez la conversation et partagez vos idées pour faire avancer le débat.
          </p>
        </section>
      </main>
      <footer className="mt-8 p-4 border-t border-black dark:border-white text-xs text-center">
        &copy; {year} Socialisme en Débat — Tous droits réservés.
      </footer>
    </div>
  );
}
