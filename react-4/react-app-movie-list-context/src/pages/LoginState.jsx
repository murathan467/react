import { useContext, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import Input from "../components/Input";
import useInput from "../hooks/useInput";
import { hasMinLength, isEmail, isEmpty } from "../utils/validation";

export default function Login() {
  const { theme } = useContext(ThemeContext);
  const cardColor = theme === "dark" ? "text-bg-dark" : "text-bg-light";
  const buttonColor = theme === "dark" ? "light" : "dark";

  const {
    value: emailVal,
    isEditted: isEmailEditied,
    handleInputBlur: handleEmailBlur,
    handleInputChange: handleEmailChange,
    hasError: emailError,
  } = useInput("", (a) => isEmail(a) && isEmpty(a));

  const {
    value: passwordVal,
    isEditted: isPasswordEditied,
    handleInputBlur: handlePasswordBlur,
    handleInputChange: handlePasswordChange,
    hasError: passwordError,
  } = useInput("", (a) => hasMinLength(a, 5));

  function handleSubmit(e) {
    e.preventDefault();
    if (emailError || passwordError) {
      return;
    }
    console.log(emailVal, passwordVal);
  }

  return (
    <div className="container py-3">
      <div className="row">
        <div className="col-7 mx-auto">
          <div className={`card border ${cardColor}`}>
            <div className="card-header">
              <h1 className="h4 mb-0">Login</h1>
            </div>
            <div className="card-body ">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <Input
                    id={"email"}
                    labelText={"Email"}
                    errorMessage={emailError && "Geçerli bir email giriniz"}
                    type="email"
                    name="email"
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                    className="form-control"
                  />
                  <Input
                    id={"password"}
                    labelText={"Password"}
                    errorMessage={passwordError && "Geçerli bir şifre giriniz"}
                    type="password"
                    name="password"
                    onChange={handlePasswordChange}
                    onBlur={handlePasswordBlur}
                    className="form-control"
                  />
                </div>
                <div>
                  <button
                    className={`btn btn-outline-${buttonColor}`}
                    // onClick={handleSubmit} bu şekilde butonada atanabilir veyahıt  forma onSubmit ile bu yapı atanabilir
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
