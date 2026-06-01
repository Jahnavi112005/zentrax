import { blogPosts } from "../data/site";
import SectionTitle from "../components/SectionTitle";

const BlogPage = () => (
  <section className="section-shell py-20">
    <SectionTitle eyebrow="Latest Insights" title="Construction & Design Blog" description="Expert insights, modern construction ideas, project planning tips, and real estate knowledge." />
    <div className="mt-10 grid gap-6 lg:grid-cols-3">
      {blogPosts.map((post) => (
        <article key={post.title} className="overflow-hidden rounded-[26px] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <img src={post.image} alt={post.title} className="h-64 w-full object-cover" />
          <div className="p-6">
            <span className="inline-block rounded-full bg-[#0d6b57] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              {post.category}
            </span>
            <h3 className="mt-4 font-display text-3xl font-semibold text-slate-950">{post.title}</h3>
            <p className="mt-3 text-sm text-[#b68d56]">{post.date}</p>
            <p className="mt-4 leading-7 text-slate-600">{post.excerpt}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default BlogPage;
