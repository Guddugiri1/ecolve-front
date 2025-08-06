import CommonHeaderSection from '@/components/tempalte/CommonHeaderSection'
import React from 'react'
import headerImages from '@/assets/blogs/header-image.webp'
import BlogSection from './components/blog-card-list'

const BlogsPage = () => {
    return (
        <>
            <CommonHeaderSection image={headerImages} />
            <BlogSection />
        </>
    )
}

export default BlogsPage