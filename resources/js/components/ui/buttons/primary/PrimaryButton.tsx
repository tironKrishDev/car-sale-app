import React from 'react'


type ButtonVariant = "primary" | "secondary" | "random";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
     variant = "primary",
  children,
  className = "",
  ...props
}) => {

      const variantStyles: Record<ButtonVariant, string> = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    random: `text-white`,
  };
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
