import SectionTitle from '@/components/global/SectionTitle';
import ContainerProvider from '@/providers/ContainerProvider';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Eye, ShieldCheck, Users, Target } from 'lucide-react'; // Icons for lists
import image from '@/assets/our-mission/How-we-do.webp';

const HowWeDoIt = () => {
    return (
        <ContainerProvider className="py-16 md:py-24">
            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12">

                {/* Left Column: Image */}
                <div className="md:w-1/3 flex justify-start items-center">
                    <Image
                        src={image}
                        alt="Infographic showing Ecolve's sustainable process"
                        className="w-full max-w-sm h-auto object-contain"
                    />
                </div>

                {/* Right Column: Structured Content */}
                <div className="md:w-2/3">

                    {/* --- NEW Mission & Vision Cards Section --- */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">

                        {/* Mission Card */}
                        <div className="bg-slate-50 rounded-xl p-6 shadow-sm border border-slate-200/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center gap-4 mb-3">
                                <Target className="w-10 h-10 text-cyan-500 flex-shrink-0" />
                                <h3 className="text-2xl font-bold text-slate-800">Our Mission</h3>
                            </div>
                            <p className="text-slate-600 text-[17px]">
                                To lead the transition towards a sustainable future by offering high-quality, biodegradable disposable products that cater to diverse needs while preserving the planet.
                            </p>
                        </div>

                        {/* Vision Card */}
                        <div className="bg-slate-50 rounded-xl p-6 shadow-sm border border-slate-200/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center gap-4 mb-3">
                                <Eye className="w-10 h-10 text-cyan-500 flex-shrink-0" />
                                <h3 className="text-2xl font-bold text-slate-800">Our Vision</h3>
                            </div>
                            <p className="text-slate-600 text-[17px]">
                                To be a global pioneer in eco-friendly disposables, inspiring communities and businesses to adopt sustainable practices.
                            </p>
                        </div>
                    </div>

                    {/* Why Choose Us & Key Features Section */}
                    <div className="mt-10">
                        <SectionTitle title='Why Choose Ecolve?' className='text-left !mb-5' />
                        <ul className="space-y-3 mb-8 text-gray-700 text-lg">
                            <li className="flex items-start gap-3"><CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />100% Biodegradable & Compostable: Our products decompose naturally, leaving no harmful residues.</li>
                            <li className="flex items-start gap-3"><ShieldCheck className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />Quality Assurance: Rigorous testing to ensure product durability and safety.</li>
                            <li className="flex items-start gap-3"><Users className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />Customer-Centric Approach: Tailored solutions to meet specific client requirements.</li>
                        </ul>
                    </div>

                    {/* Call to Action Button */}
                    <div className="mt-8">
                        <Link href="/products">
                            <span className="inline-block bg-gradient-to-b from-[#13d3ff] to-[#0099CC] text-white font-bold py-3 px-8 rounded-lg shadow-md hover:opacity-90 transition-opacity duration-300">
                                Join us in our mission. Explore our product range today.
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </ContainerProvider>
    );
};

export default HowWeDoIt;