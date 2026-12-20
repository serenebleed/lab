import { useState } from 'react';

export default function PostPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <>
      <h1>Карточка поста</h1>
      <button onClick={() => setIsDarkMode((prev) => !prev)}>
        {isDarkMode ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
      </button>

      <article className={isDarkMode ? 'post post-dark' : 'post'}>
        <h2>Что такое useState?</h2>
        <p>
          Хук useState хранит локальное состояние компонента. Каждый вызов setState
          приводит к повторному рендеру.
        </p>
        <button onClick={() => setLikes((prev) => prev + 1)}>👍 Нравится ({likes})</button>
        <button onClick={() => setDislikes((prev) => prev + 1)}>👎 Не нравится ({dislikes})</button>
        <button
          onClick={() => {
            setLikes(0);
            setDislikes(0);
          }}
        >
          Сброс
        </button>
      </article>
    </>
  );
}