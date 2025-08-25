import { useState } from "react";
import "./index.css";

//Rus
// 1. Создайте отдельные компоненты:
//    - Button: универсальный компонент кнопки.
//    - Modal: универсальный компонент модального окна.
//    - Main: компонент, представляющий основное содержимое приложения.

// 2. Разместите файлы компонентов:
//    - Поместите компоненты Button, Modal и Main в отдельные файлы внутри папки src/components.

// 3. Экспортируйте и импортируйте компоненты:
//    - Экспортируйте Button, Modal и Main из их файлов.
//    - Импортируйте эти компоненты в тех местах, где они используются.

// 4. Создайте универсальный компонент Button:
//    - Настройте компонент так, чтобы он:
//      - Принимал проп `children` для отображения текста внутри кнопки.
//      - Принимал проп для изменения CSS-класса кнопки:
//          - Например, класс "button" для одной стилизации и "closeButton" для другой.
//      - Позволял добавлять разные функции в `onClick` (например, для закрытия модального окна).

// 5. Создайте универсальный компонент Modal:
//    - Настройте модальное окно с помощью следующих пропсов:
//      - `title`: текст заголовка окна.
//      - `content`: содержимое окна (текст или компоненты).
//      - `showCloseButton`: флаг, который управляет отображением кнопки закрытия.

// 6. Создайте функцию в App:
//    - Напишите функцию в компоненте App, которую можно передавать через пропсы в компонент Button.
//    - Эта функция будет выполнять какое-либо действие, например, открывать или закрывать модальное окно.

// 7. Избавьтесь от "prop drilling":
//    - Используйте технику component composition, чтобы передавать данные и функции напрямую между компонентами.
//    - Это поможет избежать передачи пропсов через промежуточный компонент Main.

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="app">
      <Main isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}></Main>
    </div>
  );
}

function Main({ isModalOpen, setIsModalOpen }) {
  return (
    <>
      <h1 className="title">Универсальный модальный компонент</h1>
      <Button setIsModalOpen={setIsModalOpen}></Button>
      {isModalOpen && <Modal setIsModalOpen={setIsModalOpen}></Modal>}
    </>
  );
}

function Modal({ setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="button--close" onClick={() => setIsModalOpen(false)}>
          &times;
        </button>
        <h2 className="modal__title">Подтвердите Свое действие</h2>
        <div className="modal__body">
          Вы уверены, что хотите продолжить? Это действие невозможно отменить.
        </div>
        <div className="modal__footer">
          <button
            onClick={() => setIsModalOpen(false)}
            className="button button--secondary"
          >
            Назад
          </button>
          <button
            className="button button--primary"
            onClick={() => {
              alert("Ok");
              setIsModalOpen(false);
            }}
          >
            Да, подтвердить
          </button>
        </div>
      </div>
    </div>
  );
}

function Button({setIsModalOpen}) {
  return (
    <button className="button button--primary" onClick={() => setIsModalOpen(true)}>
      Открыть модальное окно
    </button>
  );
}
