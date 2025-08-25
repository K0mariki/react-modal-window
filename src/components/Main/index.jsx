import "./style.css";
import Button from "./../Button";

export default function Main({ isModalOpen, setIsModalOpen, children }) {
  return (
    <>
      <h1 className="title">Универсальный модальный компонент</h1>
      <Button variant="primary" onClick={() => setIsModalOpen(true)}>
        Открыть модальное окно
      </Button>
      {isModalOpen && children}
    </>
  );
}
