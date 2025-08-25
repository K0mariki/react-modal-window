import "./style.css"
import Button from "./../Button"
import Modal from "./../Modal"

export default function Main({ isModalOpen, setIsModalOpen }) {
  return (
    <>
      <h1 className="title">Универсальный модальный компонент</h1>
      <Button variant="primary" onClick={() => setIsModalOpen(true)}>
        Открыть модальное окно
      </Button>
      {isModalOpen && <Modal setIsModalOpen={setIsModalOpen}></Modal>}
    </>
  );
}