"use server";

import z from "zod";

const confirmPassword = (password: string) => {
  if (password === "12345") {
    return true;
  } else return false;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const formSchema = z.object({
  email: z.email({ error: "이메일 형식으로 입력해주세요." }),
  userName: z.string().min(3, "3자 이상이어야 합니다."),
  password: z
    .string()
    .refine(confirmPassword, { error: "잘못된 비밀번호 입니다." }),
});

export default async function logIn(prevItem: any, formData: FormData) {
  await sleep(1000);
  const data = {
    email: formData.get("email"),
    userName: formData.get("userName"),
    password: formData.get("password"),
  };

  const result = formSchema.safeParse(data);
  if (!result.success) {
    const flatten = z.flattenError(result.error);
    return { fieldError: flatten.fieldErrors, success: false };
  } else {
    return { fieldError: null, success: true };
  }
}
