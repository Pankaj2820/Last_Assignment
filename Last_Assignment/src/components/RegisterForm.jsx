import useForm from '../hooks/formHooks.jsx';
import { useUser } from '../hooks/apiHooks.jsx';

const RegisterForm = () => {
  const { postUser } = useUser();

  const initValues = {
    username: "",
    email: "",
    password: "",
  };

  const doRegister = async () => {
    console.log(inputs);
    try {
      const registerResult = await postUser(inputs);
      console.log('Register result:', registerResult);
      alert('Registration successful! You can now login.');
    } catch (error) {
      console.error('Registration failed:', error.message);
      alert('Registration failed: ' + error.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doRegister,
    initValues
  );

  console.log(inputs);

  return (
    <div className="container">
      <div className="card">
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="registeruser">Username</label>
            <input
              name="username"
              type="text"
              id="registeruser"
              onChange={handleInputChange}
              autoComplete="username"
            />
          </div>
          <div className="field">
            <label htmlFor="registeremail">Email</label>
            <input
              name="email"
              type="email"
              id="registeremail"
              onChange={handleInputChange}
              autoComplete="email"
            />
          </div>
          <div className="field">
            <label htmlFor="registerpassword">Password</label>
            <input
              name="password"
              type="password"
              id="registerpassword"
              onChange={handleInputChange}
              autoComplete="new-password"
            />
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">Register</button>
            <button className="btn btn-secondary" type="button" onClick={() => window.history.back()}>Cancel</button>
            <span className="muted">Already have an account? <a href="/login">Login</a></span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
