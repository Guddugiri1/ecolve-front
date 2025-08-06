import React from 'react'

type ContainerProviderProps = {
    children: React.ReactNode;
    className?: string;
    id?: string;
}
const ContainerProvider: React.FC<ContainerProviderProps> = ({ children,className,id }) => {
    return (
        <div className={`min-h-auto bg-background py-10 ${className}`} id={id}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </div>
    )
}
export default ContainerProvider