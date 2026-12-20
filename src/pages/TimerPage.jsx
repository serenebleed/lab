import { useEffect, useState } from 'react';

function TimerPage() {
  const [seconds, setSeconds] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning]);

  useEffect(() => {
    if (seconds === 0) {
      setIsRunning(false);
    }
  }, [seconds]);

  useEffect(() => {
    document.title = `Осталось: ${seconds} с`;
    console.log('seconds:', seconds);

    return () => {
      document.title = 'React Practice';
    };
  }, [seconds]);

  function handleReset() {
    setIsRunning(false);
    setSeconds(60);
  }

  return (
    <>
      <h1>Таймер обратного отсчёта</h1>
      <p className="big">{seconds}</p>
      <div className="row">
        <button
          onClick={() => setIsRunning((prev) => !prev)}
          disabled={seconds === 0}
        >
          {isRunning ? 'Пауза' : 'Старт'}
        </button>
        <button onClick={handleReset}>Сброс</button>
      </div>
      {seconds === 0 && <p>Время вышло!</p>}
    </>
  );
}

export default TimerPage;