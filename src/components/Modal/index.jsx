import "./style.css";

export default function Modal({ setIsModalOpen, children, content, title }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">{title}</h2>
        <div className="modal__body">{content}</div>
        <div>{children}</div>
      </div>
    </div>
  );
}
