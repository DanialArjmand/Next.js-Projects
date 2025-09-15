"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { registerSchema } from "../../app/schemas/validationSchemas";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import apiClient from "../../app/api/apiConfig";

import "../custom-toast.css";
import UserInput from "../../app/components/UserInput";
import PasswordInput from "../../app/components/PasswordInput";

import styles from "../page.module.css";

const registerUser = async (userData) => {
  const { confirmPassword, ...payload } = userData;
  const { data } = await apiClient.post("/auth/register", payload);
  return data;
};

const getRegisterErrorMessage = (error) => {
  const apiMessage = error?.response?.data?.message || "";

  if (apiMessage === "User already exists") {
    return "این نام کاربری قبلاً ثبت شده است";
  }

  return "خطایی در ثبت نام رخ داد. لطفاً دوباره تلاش کنید.";
};

function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      toast.success("ثبت نام با موفقیت انجام شد! اکنون می‌توانید وارد شوید.", {
        className: "toast-base toast-success",
        progressClassName: "toast-success-progress",
        position: "top-right",
        autoClose: 4500,
      });
      router.push("/");
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className={styles.pageContainer}>
      <h2 className={styles.headerText}>بوت کمپ بوتواستارت</h2>
      <form className={styles.formLogin} onSubmit={handleSubmit(onSubmit)}>
        <img className={styles.logo} src="/images/Union.svg" alt="logo" />
        <h2 className={styles.textLogin}>فرم ثبت نام</h2>

        {mutation.isError && (
          <p className={styles.errorText} style={{ textAlign: "center" }}>
            {getRegisterErrorMessage(mutation.error)}
          </p>
        )}

        <UserInput
          name="username"
          placeholder="نام کاربری"
          register={register}
          errors={errors}
        />

        <PasswordInput
          name="password"
          placeholder="رمز عبور"
          register={register}
          errors={errors}
          isVisible={isPasswordVisible}
          toggleVisibility={() => setIsPasswordVisible(!isPasswordVisible)}
        />

        <PasswordInput
          name="confirmPassword"
          placeholder="تکرار رمز عبور"
          register={register}
          errors={errors}
          isVisible={isConfirmPasswordVisible}
          toggleVisibility={() =>
            setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
          }
        />

        <button
          type="submit"
          className={styles.buttonLogin}
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? "در حال ثبت نام..." : "ثبت نام"}
        </button>
        <Link className={styles.linkLogin} href="/">
          حساب کاربری دارید؟
        </Link>
      </form>
    </div>
  );
}

export default RegisterPage;
