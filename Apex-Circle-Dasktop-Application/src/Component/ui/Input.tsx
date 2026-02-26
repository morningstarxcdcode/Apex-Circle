import React from "react";
import { getTheme } from "../../config/them.config";

type InputProps = {
  label: string;
  name: string;
  placeholder?: string;
  value: string;
  onChange: (name: string, value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  className?: string;
};

export const Input = (props: InputProps) => {
  let theme = getTheme("light");
  return (
    <div
      className={`input-container flex flex-col gap-2 mb-4 ${props.className || ""}`}
    >
      <label
        className="text-md text-gray-400 uppercase font-semibold"
        htmlFor={props.name}
      >
        {props.label}
      </label>
      <input
        id={props.name}
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={(e) => props.onChange(props.name, e.target.value)}
        onKeyDown={props.onKeyDown}
        type={props.type || "text"}
        className="border-2 rounded-lg p-2 text-2xl"
        style={{
          borderColor: theme.borderColor.primary,
        }}
      />
      {props.error && <span className="error">{props.error}</span>}
    </div>
  );
};
