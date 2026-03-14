import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../hooks/useAuth';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="shell">
      <header className="nav">
        <div className="logo">TaskFlow</div>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="user">{user.name}</span>
              <button className="ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="ghost">Register</Link>
            </>
          )}
        </div>
      </header>
      <main className="content">{children}</main>
    </div>
  );
};

export default Layout;
