import { loginAction } from '../actions';
export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <form action={loginAction} style={{ maxWidth: 360, margin: '60px auto' }}>
      <h1>Warita · Admin</h1>
      <label htmlFor="pw">Kata laluan</label>
      <input id="pw" name="pw" type="password" autoFocus required />
      {sp?.salah ? <p className="err">Kata laluan salah.</p> : null}
      <p><button className="btn main">Log masuk</button></p>
    </form>
  );
}
