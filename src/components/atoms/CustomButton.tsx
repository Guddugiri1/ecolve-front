import { LoaderCircle } from 'lucide-react';
import { Button } from '../ui/button';

const CustomButton = ({
    loading,
    title,
    type = 'submit',
    onClick = () => { },
    className = '',
    ...props
}: {
    loading: boolean;
    title: string;
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    className?: string;
    [key: string]: any;
}) => {
    return (
        <Button
            className={`w-fit justify-self-end transition-transform cursor-pointer duration-200 ease-in-out ${loading ? 'cursor-not-allowed' : ''} ${className}`}
            type={type}
            onClick={onClick}
            disabled={loading}
            aria-label="Submit form"
        >
            {loading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}{' '}
            {title}
        </Button>
    );
};

export default CustomButton;