import { string, object } from "yup";

export const LoginSchema = object({
  email: string()
    .required("Email kiritish majburiy")
    .email("Email formatida bo'lishi kerak"),
  password: string()
    .required("Password kiritish majburiy")
    .min(6, "Minimum 6ta harf bo'lishi kerak"),
});
