import { useState } from "react";

export default function useInput(initialValues, validationFn) {
  const [value, setValue] = useState(initialValues);
  const [isEditted, setIsEditted] = useState(false);

  const isValid = !validationFn(value);

  function handleInputChange(e) {
    setValue(e.target.value);
    setIsEditted(false);
  }

  function handleInputBlur() {
    setIsEditted(true);
  }

  return {
    value,
    isEditted,
    handleInputBlur,
    handleInputChange,
    hasError: isEditted && isValid,
  };
}
