import SectionTitle from '@/components/global/SectionTitle';
import ContainerProvider from '@/providers/ContainerProvider';
import images from '@/assets/blogs/header-image.webp';
import relatedBlogImage from '@/assets/blogs/blog1.webp';
import React from 'react';
import Image from 'next/image';
// Blog data constant
const blogData = {
    title: 'The Best Natural Napkins for Weddings, Baby Showers, and Gatherings',
    date: 'MAY 16, 2025',
    author: 'EcoSoul Team',
    image: images,
    content: `
    <p>If you have always been big on hosting gatherings, you know how recklessly paper napkins are tossed away. Whether it’s wiping the hands, plates, or a surface, these napkins literally send our planet down the drain.</p>
    <h2>Why Choose Natural Napkins?</h2>
    <p>Switching to natural napkins can significantly reduce your environmental footprint. Made from sustainable materials, they decompose faster than traditional paper napkins and don’t contribute to landfill waste.</p>
    <ul>
      <li><strong>Eco-Friendly:</strong> Made from bamboo or recycled materials.</li>
      <li><strong>Stylish:</strong> Available in various designs to match your event theme.</li>
      <li><strong>Cost-Effective:</strong> Comparable pricing to mainstream brands.</li>
    </ul>
    <p>Next time you’re planning a wedding, baby shower, or gathering, consider making the switch to natural napkins and contribute to a greener planet!</p>
  `,
    relatedPosts: [
        {
            title: 'How To Celebrate Mom & Planet-Earth Sustainably?',
            date: 'MAY 11, 2025',
            image: relatedBlogImage
        },
        {
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            date: 'MAY 9, 2025',
            image: relatedBlogImage
        },
    ],
};

type TBlogData = {
    slug: string;
}


// Blog Details Page Component
const BlogDetailsPage: React.FC<TBlogData> = ({ slug }) => {
    console.log("slug", slug)
    return (
        <ContainerProvider>
            {/* Blog Header */}
            <div className="max-w-4xl mx-auto">
                <SectionTitle title={blogData.title} className="text-start mb-8 " />
                {/* <h1 className="text-4xl font-bold text-teal-800 mb-4">{blogData.title}</h1> */}
                <div className="flex items-center text-sm text-gray-600 mb-6">
                    <span>{blogData.date}</span>
                    <span className="mx-2">•</span>
                    <span>By {blogData.author}</span>
                </div>

                {/* Hero Image */}
                <Image
                    src={blogData.image}
                    alt={blogData.title}
                    className="w-full h-96 object-cover rounded-lg mb-8"
                />

                {/* Blog Content */}
                <div
                    className="prose prose-lg max-w-none text-gray-800"
                    dangerouslySetInnerHTML={{ __html: blogData.content }}
                />

                {/* Related Posts Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-semibold text-teal-800 mb-6">
                        Related Posts
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogData.relatedPosts.map((post, index) => (
                            <div
                                key={index}
                                className="bg-white shadow-md rounded-lg overflow-hidden"
                            >
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-40 object-cover"
                                />
                                <div className="p-4">
                                    <p className="text-sm text-teal-600 mb-2">{post.date}</p>
                                    <h3 className="text-lg font-semibold text-teal-800">
                                        {post.title}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ContainerProvider>
    );
};

export default BlogDetailsPage;