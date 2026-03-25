import Label from "@/components/atoms/Label";
import Input from "@/components/atoms/Input";
import TextArea from "@/components/atoms/TextArea";
import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  id: string;
  required?: boolean;
};

type InputFieldProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & { as?: "input" };

type TextAreaFieldProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: "textarea";
    rows?: number;
  };

type FormFieldProps = InputFieldProps | TextAreaFieldProps;

export default function FormField(props: FormFieldProps) {
  const { label, id, required, as = "input", ...rest } = props;

  return (
    <div>
      <Label htmlFor={id} required={required} className="mb-1">
        {label}
      </Label>
      {as === "textarea" ? (
        <TextArea
          id={id}
          rows={(rest as TextAreaFieldProps).rows ?? 3}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <Input id={id} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}
    </div>
  );
}
