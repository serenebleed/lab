import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  const cls = ({ isActive }) => (isActive ? 'active' : undefined);

  return (
    <>
      <header className="header">
        <nav>
          <NavLink to="/todos" className={cls}>Задачи</NavLink>
          <NavLink to="/post" className={cls}>Пост</NavLink>
          <NavLink to="/timer" className={cls}>Таймер</NavLink>
          <NavLink to="/lab2" className={cls}>Лаба 2</NavLink>
          <NavLink to="/lab2-2" className={cls}>Лаба 2.2</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}