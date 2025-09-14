import { useNavigate } from "react-router-dom";
import { Button, Input } from "antd";
import { useFormik } from "formik";
import { useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";
import Heading from "../../components/Heading";
import { LoginSchema } from "../../validation/Login";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  id: number;
  role: "ADMIN" | "USER";
  iat: number;
  exp: number;
}

const Login = () => {
  const navigate = useNavigate();
  const [isPenning, setPenning] = useState(false);
  const [_cookies, setCookies] = useCookies(["token"]);

  const { values, errors, handleBlur, handleChange, handleSubmit, touched } =
    useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: LoginSchema,
      onSubmit: async (data: { email: string; password: string }) => {
        try {
          setPenning(true);
          const res = await axios.post(
            "http://localhost:3000/user/login",
            data
          );

          setCookies("token", res.data.access_token, { path: "/" });

          const decoded: DecodedToken = jwtDecode(res.data.access_token);

          if (decoded.role === "ADMIN") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        } catch (err: any) {
          console.error("Login error ❌", err);
        } finally {
          setPenning(false);
        }
      },
    });

  return (
    <div className="container mx-auto max-w-[500px] pt-[90px]">
      <Heading tag="h1" classList="!mb-[12px]">
        Dasturga kirish
      </Heading>
      <form onSubmit={handleSubmit} className="mt-[38px]" autoComplete="off">
        <label>
          <Input
            className={`${
              errors.email && touched.email
                ? "!border-red-500 !text-red-500"
                : ""
            }`}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            allowClear
            name="email"
            type="text"
            size="large"
            placeholder="Email"
          />
          {errors.email && touched.email && (
            <span className="text-[13px] text-red-500">{errors.email}</span>
          )}
        </label>
        <label>
          <Input.Password
            className={`${
              errors.password && touched.password
                ? "!border-red-500 !text-red-500"
                : ""
            } mt-[24px]`}
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            allowClear
            name="password"
            type="password"
            size="large"
            placeholder="Parol"
          />
          {errors.password && touched.password && (
            <span className="text-[13px] text-red-500">{errors.password}</span>
          )}
        </label>
        <Button
          loading={isPenning}
          htmlType="submit"
          className={`w-full !bg-black !h-[45px] mt-[24px] !text-[18px] !font-medium ${
            isPenning ? "cursor-not-allowed" : ""
          }`}
          type="primary"
        >
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default Login;
