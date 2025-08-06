import ContainerProvider from "@/providers/ContainerProvider";
import BlogCard from "./blog-card";
import image1 from "@/assets/blogs/blog1.webp";

const BlogSection: React.FC = () => {
    const blogPosts = [
        {
            date: 'MAY 16, 2025',
            title: 'The Best Natural Napkins for Weddings, Baby Showers, and Gatherings',
            excerpt:
                'If you have always been big on hosting gatherings, you know how recklessly paper napkins are tossed away. Whether it’s wiping the hands, plates, or a surface, these napkins literally send our planet down the drain...',
            image: image1
        },
        {
            date: 'MAY 11, 2025',
            title: 'How To Celebrate Mom & Planet-Earth Sustainably?',
            excerpt:
                "Planning a special day with your mom? With Mother’s Day around the corner, why not honor Mother Earth as well? Whether, you’re planning a bougie brunch with your mom or a spring picnic out...",
            image: image1
        },
        {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
         {
            date: 'MAY 9, 2025',
            title: 'Why EcoSoul’s Compostable Straws Are Better Than Plastic Straws?',
            excerpt:
                'Sipping on a drink has never felt this good!! How many times have you felt bad when you took a sip from those nasty single-use plastic straws? Well, there’s no denying that while disposable products like...',
            image: image1
        },
    ];

    return (
        <ContainerProvider  >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
                    <BlogCard
                        key={index}
                        date={post.date}
                        title={post.title}
                        excerpt={post.excerpt}
                        image={post.image}
                    />
                ))}
            </div>
        </ContainerProvider>
    );
};

export default BlogSection;