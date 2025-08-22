import Spinner from './Spinner';

const Button = ({ children, isLoading, disabled, variant = 'primary', type = 'button', onClick }) => {
  const base = "px-6 py-2 rounded-lg font-medium transition transform hover:scale-105 focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark focus:ring-primary",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`${base} ${variants[variant]} ${isLoading ? 'opacity-80 cursor-not-allowed' : ''}`}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default Button;