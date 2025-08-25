import "./style.css"
import Button from "./../Button"

export default function Modal({ setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <Button variant="close" onClick={() => setIsModalOpen(false)}>
          &times;
        </Button>
        <h2 className="modal__title">Подтвердите Свое действие</h2>
        <div className="modal__body">
          Вы уверены, что хотите продолжить? Это действие невозможно отменить.
        </div>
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
      </div>
    </div>
  );
}