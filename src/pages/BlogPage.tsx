import { Link } from "react-router-dom";
import Contact from "../components/Contact";
import { isDraft, posts } from "../data/blog";

export const formatDate = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function BlogPage() {
  return (
    <main>
      <section className="mx-auto max-w-[860px] px-6 pb-20 pt-36 md:pb-32 md:pt-44">
        <h1 className="text-5xl font-light tracking-tight md:text-7xl">
          Notes from the <span className="font-display italic">set</span>
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
          What we learn making films with AI, including what failed.
        </p>
        <ul className="mt-14 divide-y divide-stroke border-y border-stroke">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`} className="group block py-8">
                <p className="text-xs text-muted">
                  {formatDate(p.date)}
                  {isDraft(p.slug) && " · Draft"}
                </p>
                <h2 className="mt-2 font-display text-3xl italic transition-colors group-hover:text-[#89AACC] md:text-4xl">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Contact />
    </main>
  );
}
