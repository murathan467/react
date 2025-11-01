import { useContext, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import { hasMinLength, isEmail, isEmpty, isEquals } from "../utils/validation";
import useInput from "../hooks/useInput";
import Input from "../components/Input";

export default function Register() {
  const { theme } = useContext(ThemeContext);
  const cardColor = theme === "dark" ? "text-bg-dark" : "text-bg-light";
  const buttonColor = theme === "dark" ? "light" : "dark";

  const [hobbies, setHobbies] = useState({
    cars: false,
    books: false,
    movies: false,
  });

  function handleHobbiesChange(e) {
    const { value, checked } = e.target;
    setHobbies((prev) => ({ ...prev, [value]: checked }));
  }

  const {
    value: email,
    isEditted: edittedEmail,
    handleInputBlur: handleEmailBlur,
    handleInputChange: handleEmailChange,
    hasError: emailError,
  } = useInput("", (a) => isEmpty(a) && isEmail(a));

  const {
    value: name,
    isEditted: edittedName,
    handleInputBlur: handleNameBlur,
    handleInputChange: handleNameChange,
    hasError: nameError,
  } = useInput("", (a) => isEmpty(a));

  const {
    value: password,
    isEditted: edittedPassword,
    handleInputBlur: handlePasswordBlur,
    handleInputChange: handlePasswordChange,
    hasError: passwordError,
  } = useInput("", (a) => hasMinLength(a, 5));

  const {
    value: repassword,
    isEditted: edittedRepassword,
    handleInputBlur: handleRepasswordBlur,
    handleInputChange: handleRepasswordChange,
    hasError: repasswordError,
  } = useInput("", (a) => isEquals(a, password));

  const paswordsequals = isEquals(password, repassword);
  const emailIsTrue = isEmail(email);
  const passwordIsEnough = hasMinLength(password, 5);

  function handleSubmit(e) {
    e.preventDefault();

    if (!passwordIsEnough) {
      return;
    }
    if (!emailIsTrue) {
      return;
    }
    if (!paswordsequals) {
      return;
    }
  }

  return (
    <div className="container py-3">
      <div className="row">
        <div className="col-7 mx-auto">
          <div className={`card border ${cardColor}`}>
            <div className="card-header">
              <h1 className="h4 mb-0">Register</h1>
            </div>
            <div className="card-body ">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <Input
                    id={"name"}
                    labelText={"Name"}
                    errorMessage={nameError && "Lütfen İsminizi Giriniz"}
                    type="text"
                    className="form-control"
                    name="name"
                    onChange={handleNameChange}
                    onBlur={handleNameBlur}
                  />
                  <Input
                    id={"email"}
                    labelText={"Email"}
                    errorMessage={
                      emailError && "lütfen geçerli bir email giriniz"
                    }
                    type="email"
                    name="email"
                    className="form-control"
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                  />
                  <div className="row">
                    <div className="col-6">
                      <Input
                        id={"password"}
                        labelText={"Password"}
                        errorMessage={
                          passwordError && "lütfen geçerli bir şifre giriniz"
                        }
                        type="password"
                        name="password"
                        className="form-control"
                        onChange={handlePasswordChange}
                        onBlur={handlePasswordBlur}
                      />
                    </div>
                    <div className="col-6">
                      <Input
                        id={"repassword"}
                        labelText={"Re-Password"}
                        errorMessage={
                          repasswordError && "lütfen aynı şifreyi giriniz"
                        }
                        type="password"
                        name="repassword"
                        className="form-control"
                        onChange={handleRepasswordChange}
                        onBlur={handleRepasswordBlur}
                      />
                    </div>
                  </div>
                  <label htmlFor="hobiler">Hobbies</label>
                  <div className={`card card-body border ${cardColor}`}>
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id="cars"
                        name="hobbies"
                        value="cars"
                        className="form-check-input"
                        onChange={handleHobbiesChange}
                        checked={hobbies.cars}
                      />
                      <label
                        htmlFor="cars"
                        className={`form-check-label text-${buttonColor}`}
                      >
                        Cars
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id="books"
                        name="hobbies"
                        value="books"
                        className="form-check-input"
                        onChange={handleHobbiesChange}
                        checked={hobbies.books}
                      />
                      <label
                        htmlFor="books"
                        className={`form-check-label text-${buttonColor}`}
                      >
                        Books
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id="movies"
                        name="hobbies"
                        value="movies"
                        className="form-check-input"
                        onChange={handleHobbiesChange}
                        checked={hobbies.movies}
                      />
                      <label
                        htmlFor="movies"
                        className={`form-check-label text-${buttonColor}`}
                      >
                        Movies
                      </label>
                    </div>
                  </div>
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
