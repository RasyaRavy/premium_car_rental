export default function BlogCard({ post }) {
  return (
    <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
          <span className="text-gray-500 text-sm">
            Image Placeholder
          </span>
        </div>
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
          {post.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <span>{post.date}</span>
          <span className="mx-2">•</span>
          <span>{post.readTime}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {post.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-gray-600">
                {post.author.charAt(0)}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-700">
              {post.author}
            </span>
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            Read →
          </button>
        </div>
      </div>
    </article>
  );
}