import Image, { StaticImageData } from "next/image";

const CommonHeaderSection = ({ image }: { image: StaticImageData }) => {
    return (
        <div className="relative w-full h-[30dvh] md:h-[47dvh] overflow-hidden">
            <div className="absolute inset-0 bg-opacity-30" />
            <Image
                src={image}
                alt="Slide background"
                fill
                style={{ objectFit: "fill" }}
                className="absolute inset-0 opacity-85 z-0 transition-opacity duration-700"
            />
        </div>
    );
};

export default CommonHeaderSection;
