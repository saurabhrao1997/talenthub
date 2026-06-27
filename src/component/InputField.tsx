import { useFormContext, type UseFormRegister } from "react-hook-form";
import type { SignupForm } from "../Pages/Register";

interface InputFieldProps {
  label: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  register: UseFormRegister<SignupForm>;
  name: keyof SignupForm;
}

export default function InputField({
  name,
  label,
  onChange,
  register,
}: InputFieldProps) {
  const formContext =useFormContext()
  return (
    <div>
      <label htmlFor="">{label}</label>
      <input type="text" {...register(name)} onChange={onChange} />
      <span>{formContext?.formState?.errors?.[name]?.message as string}</span>
    </div>
  );
}
