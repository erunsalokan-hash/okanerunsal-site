import { Link, Navigate, useParams } from "react-router-dom";
import Contact from "../components/Contact";
import { affiliate, isDraft, posts, type Block, type Img } from "../data/blog";
import { formatDate } from "./BlogPage";

const text = "text-base leading-[1.8] text-text-primary/80 md:text-lg";

function Render({ b }: { b: Block }) {
  if ("h" in b) return <h2 className="!mt-14 font-display text-3xl italic">{b.h}</h2>;
  if ("p" in b) return <p className={text}>{b.p}</p>;
  if ("ul" in b) return <ul className={`${text} list-disc space-y-2 pl-5`}>{b.ul.map((i) => <li key={i}>{i}</li>)}</ul>;
  if ("ol" in b) return <ol className={`${text} list-decimal space-y-2 pl-5`}>{b.ol.map((i) => <li key={i}>{i}</li>)}</ol>;
  if ("pair" in b)
    return (
      <div className="!my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:-mx-32">
        {b.pair.map((i) => <Figure key={i.src} i={i} />)}
      </div>
    );
  return <div className="!my-10"><Figure i={b.img} /></div>;
}

function Figure({ i }: { i: Img }) {
  return (
    <figure>
      <img src={i.src} alt={i.alt} loading="lazy" className="w-full rounded-2xl" />
      {i.caption && <figcaption className="mt-3 text-sm text-muted">{i.caption}</figcaption>}
    </figure>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/" replace />;
  return (
    <main>
      <article className="mx-auto max-w-[720px] px-6 pb-20 pt-32 md:pb-32 md:pt-44">
        <Link to="/blog" className="text-sm text-muted transition-colors hover:text-text-primary">← All notes</Link>
        <h1 className="mt-8 text-4xl font-light leading-tight tracking-tight md:text-6xl">{post.title}</h1>
        <p className="mt-5 text-sm text-muted">
          Okan Erünsal · {formatDate(post.date)}
          {isDraft(post.slug) && " · Draft, visible only on this computer"}
        </p>
        <p className="mt-10 border-l-2 border-[#4E85BF] pl-5 text-lg leading-relaxed md:text-xl">{post.summary}</p>
        <div className="mt-10 space-y-6">
          {post.blocks.map((b, i) => <Render key={i} b={b} />)}
        </div>
        <aside className="mt-16 rounded-2xl border border-stroke bg-surface p-6 text-sm leading-relaxed text-muted">
          <a href={affiliate.href} target="_blank" rel="sponsored noreferrer" className="text-text-primary underline underline-offset-4">Runway</a>
          : 25% off with my code <strong className="text-text-primary">{affiliate.code}</strong>. I earn a commission if you subscribe.
        </aside>
        {posts.filter((p) => p.slug !== post.slug).map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group mt-10 block">
            <p className="text-sm text-muted">Read next</p>
            <p className="mt-1 font-display text-2xl italic transition-colors group-hover:text-[#89AACC]">{p.title}</p>
          </Link>
        ))}
      </article>
      <Contact />
    </main>
  );
}
