import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import { hasMinLength, isEmail, isEmpty, isEquals } from "../utils/validation";

export default function Register() {
  const { theme } = useContext(ThemeContext);
  const cardColor = theme === "dark" ? "text-bg-dark" : "text-bg-light";
  const buttonColor = theme === "dark" ? "light" : "dark";

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const email = formData.get("email");
    const name = formData.get("name");
    const password = formData.get("password");
    const rePassword = formData.get("repassword");
    const hobbies = formData.getAll("hobbies");

    const data = Object.fromEntries(formData.entries());
    data.hobbies = hobbies;

    const paswordsequals = isEquals(password, rePassword);
    const emailIsTrue = isEmail(email);
    const passwordIsEnough = hasMinLength(password, 5);

    if (!passwordIsEnough) {
      return;
    }
    if (!emailIsTrue) {
      return;
    }
    if (!paswordsequals) {
      return;
    }
    console.log(data);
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
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    id="name"
                  />
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                  />
                  <div className="row">
                    <div className="col-6">
                      <label htmlFor="password" className="form-label mt-3">
                        Password
                      </label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        className="form-control"
                      />
                      {paswordsequals && (
                        <div className="invalid-feedback d-block">
                          Şifreler aynı değil
                        </div>
                      )}
                    </div>
                    <div className="col-6">
                      <label htmlFor="password" className="form-label mt-3">
                        Re-Password
                      </label>
                      <input
                        type="password"
                        id="repassword"
                        name="repassword"
                        className="form-control"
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
