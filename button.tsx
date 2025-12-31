"use client";
import { useFormStatus } from "react-dom";

interface IButtonProps {
  text: string;
}

export default function Button({ text }: IButtonProps) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="disabled:cursor-not-allowed disabled:bg-neutral-500 disabled:text-neutral-300 w-96 rounded-4xl py-2 px-10 mt-3 bg-neutral-200 font-extrabold hover:cursor-pointer"
    >
      {pending ? "Loading..." : text}
    </button>
  );
}
