import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1>Lab 10: Authentication</h1>
      <p>Create an account, log in, see a private page, and log out.</p>
      <p>
        <Link href="/register">Register</Link> · <Link href="/login">Log in</Link> ·{" "}
        <Link href="/account">My account</Link>
      </p>
    </section>
  );
}
