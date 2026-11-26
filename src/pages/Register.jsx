function Register() {
  return (
    <div className="register-page">
      <h1>Create Account</h1>

      <form>
        <div>
          <label>Full Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            placeholder="Create a password"
          />
        </div>

        <button type="button">Register</button>
      </form>
    </div>
  );
}

export default Register;