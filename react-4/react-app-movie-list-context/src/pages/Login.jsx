import { useContext, useRef, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Login() {
  const { theme } = useContext(ThemeContext);
  const cardColor = theme === "dark" ? "text-bg-dark" : "text-bg-light";
  const buttonColor = theme === "dark" ? "light" : "dark";
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const email = useRef(); //useRef yapısı state kavramı yerine kullanılır bu yapı sayesinde return içeriisnde ref={} komutu ile beraber içerisinde yazılan değer email yerine yazdırılır form submit edilince const ile karşılık oluşturulan değişken ise .current ile beraber işaret edilir .value eklenince ise değeri karşımıza çıkar
  const password = useRef();

  function handleSubmit(e) {
    e.preventDefault();
    setEmailError(false);
    setPasswordError(false);
    const emailVal = email.current.value;
    const passwordVal = password.current.value;

    const emailIsInValid = !emailVal.includes("@");
    const passwordIsInValid = passwordVal.length < 5;

    if (emailIsInValid) {
      setEmailError(true);
      return;
    }
    if (passwordIsInValid) {
      setPasswordError(true);
      return;
    }

    console.log(emailVal, passwordVal);

    email.current.value = "";
    password.current.value = "";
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
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    ref={email}
                    className="form-control"
                  />
                  {emailError && (
                    <div className="invalid-feedback d-block">
                      Geçerli bir adet email giriniz
                    </div>
                  )}
                  <label htmlFor="email" className="form-label mt-3">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    ref={password}
                    className="form-control"
                  />
                  {passwordError && (
                    <div className="invalid-feedback d-block">
                      Geçerli bir adet parola giriiniz
                    </div>
                  )}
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
