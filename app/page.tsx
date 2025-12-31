"use client";

import Button from "@/button";
import Input from "@/input";
import { EnvelopeIcon, KeyIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useActionState } from "react";
import logIn from "./actions";

export default function Home() {
  const [state, action] = useActionState(logIn, null);
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center gap-10">
      <Image
        className="dark:invert"
        src="/next.svg"
        alt="Next.js logo"
        width={100}
        height={20}
        priority
      />
      <form action={action} className="flex flex-col gap-4">
        <div className="flex relative items-center">
          <Input
            icon={
              <EnvelopeIcon className="h-6 w-6 text-gray-500 absolute left-2 top-2" />
            }
            errors={state?.fieldError?.email}
            placeholder="Email"
            name="email"
          />
        </div>

        <div className="flex relative items-center">
          <Input
            icon={
              <UserIcon className="h-6 w-6 text-gray-500 absolute left-2 top-2" />
            }
            errors={state?.fieldError?.userName}
            placeholder="Username"
            name="userName"
          />
        </div>
        <div className="flex relative items-center">
          <Input
            icon={
              <KeyIcon className="h-6 w-6 text-gray-500 absolute left-2 top-2" />
            }
            errors={state?.fieldError?.password}
            type="password"
            placeholder="Password"
            name="password"
          />
        </div>

        <Button text="Log in"></Button>
        {state?.success ? (
          <div className="w-96 rounded-xl py-3 px-10 bg-green-600">
            Welcome back!
          </div>
        ) : null}
      </form>
    </div>
  );
}
