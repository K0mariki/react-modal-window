import { useState } from "react";
import "./index.css";
import Main from "./components/Main";
import Modal from "./components/Modal";
import Button from "./components/Button";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">
      <Main isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
        <Modal
          setIsModalOpen={setIsModalOpen}
          title="Подтвердите cвое действие"
          content="Вы уверены, что хотите продолжить? Это действие невозможно отменить."
          showCloseButton
        >
          <Button variant="close" onClick={() => setIsModalOpen(false)}>
            &times;
          </Button>
          <div className="modal__footer">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Назад
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                alert("Ok");
                setIsModalOpen(false);
              }}
            >
              Да, подтвердить
            </Button>
          </div>
        </Modal>
      </Main>
    </div>
  );
}
