import styles from "./AuthLogin.module.css";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import Loading from "../Loading";
import { useMutation } from "@tanstack/react-query";
import Authentication from "../../services/auth";
import useAuth from "../../hooks/useAuth";
import useNotification from "../../hooks/useNotification";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser } = useAuth();

  const { createNotificationMessage } = useNotification();

  const navigate = useNavigate();

  const onEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const onPasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const loginMutation = useMutation({
    mutationFn: () => Authentication.loginUser(email, password),
    retry: 1,
    onSuccess: (data) => {
      const { data: _data } = data;
      loginUser(_data);
      navigate("/uploads");
    },
    onError: (error) => {
      console.log({
        error,
      });
      createNotificationMessage(error.message);
      setEmail("");
      setPassword("");
    },
  });

  const onAuthLogin = (event) => {
    event.preventDefault();
    loginMutation.mutate();
  };

  if (loginMutation.isPending) return <Loading title="Trying to sign you in" />;

  return (
    <main className={styles.wrapper}>
      <section className={styles.parent}>
        <article className={styles.article}>
          <h1 className={styles.title}>Welcome back.</h1>
        </article>
        <form onSubmit={onAuthLogin} className={styles.form}>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="email">
              Email address
            </label>
            <input
              value={email}
              onChange={onEmailChange}
              required={true}
              className={styles.field}
              type="email"
              id="email"
              placeholder="Email address"
            />
          </div>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <input
              value={password}
              onChange={onPasswordChange}
              required={true}
              className={styles.field}
              type={!password || showPassword ? "text" : "password"}
              id="password"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.show}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div className={styles.container}>
            <button type="submit" className={styles.action}>
              Sign In
            </button>
          </div>
          <aside className={styles.aside}>
            <Link to="/forgot-password" className={styles.link}>
              Forgot Password
            </Link>
            <Link to="/register" className={styles.link}>
              Register
            </Link>
          </aside>
        </form>
      </section>
    </main>
  );
}

export default Auth;
