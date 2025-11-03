import BlogCard from "./BlogCard";

export default function BlogSection({ blogPosts }) {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Blog & Tips
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Latest tips, guides, and insights about the automotive world and premium cars
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}