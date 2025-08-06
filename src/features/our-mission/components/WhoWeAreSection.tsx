import SectionTitle from '@/components/global/SectionTitle'
import ContainerProvider from '@/providers/ContainerProvider'
import React from 'react'
import image from '@/assets/our-mission/globe.webp'
import Image from 'next/image'

const WhoWeAreSection = () => {
    return (
        <ContainerProvider className='!pb-0'>
            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                {/* Left Column: Text Content */}
                <div className="md:w-2/3">
                    <SectionTitle title='Who We Are?' className='text-left !mb-5' />
                    {/* Updated paragraphs with spacing */}
                    <div className="space-y-4 text-gray-700 text-lg">
                        <p>
                            At Ecolve Industries, we believe that sustainability is not just a trend—it's a responsibility. Our planet is facing a critical need to reduce plastic pollution, and we’re here to be part of the solution. That’s why we’ve dedicated ourselves to developing and delivering eco-friendly, biodegradable disposable products that help consumers and businesses make environmentally responsible choices without compromising on convenience or quality.
                        </p>
                        <p>
                            Whether you’re running a restaurant, organizing a large event, managing a hospital, or simply trying to make your home more sustainable, our wide range of disposable products offers a greener alternative to plastic and foam. Each item in our lineup is crafted from natural, renewable, and compostable materials like sugarcane bagasse and areca palm leaves, ensuring a minimal carbon footprint from production to disposal.
                        </p>
                        <p>
                            At Ecolve, we don’t just sell products—we promote a way of life that values the planet. We invite you to join our mission and make eco-conscious living accessible, practical, and impactful. Together, let’s evolve toward a cleaner, greener tomorrow.
                        </p>
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className="md:w-1/3 flex justify-end items-center">
                    <Image
                        src={image}
                        alt="Globe with green arrows, representing Ecolve's mission"
                        className="w-full max-w-sm h-auto object-contain"
                    />
                </div>
            </div>
        </ContainerProvider>
    )
}

export default WhoWeAreSection;