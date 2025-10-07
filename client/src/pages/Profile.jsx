import { useAuth } from "../auth/AuthContext";
export default function Profile() {
  const { user } = useAuth();
  return (
    <div style={{ maxWidth: 600, margin: "24px auto" }}>
      <h2>Perfil</h2>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
