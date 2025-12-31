import { InputHTMLAttributes, ReactNode } from "react";

interface IInputProps {
  errors?: string[];
  name: string;
  icon: ReactNode;
}

export default function FormInput({
  errors = [],
  name,
  icon,
  ...rest
}: IInputProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      {icon}
      <input
        name={name}
        className="w-96 rounded-4xl py-2 px-10 focus:outline-none focus:ring-2 focus:ring-neutral-500 placeholder:text-neutral-400 border border-gray-400  focus:ring-offset-2"
        {...rest}
      />
      {errors.map((error, index) => (
        <span key={index} className="text-red-500 font-medium">
          {error}
        </span>
      ))}
    </div>
  );
}
