const Button = ({ className, text, onClick }) => {
  return (
    <a onClick={onClick} className={`${className ?? ""}cta-wrapper`}>
      <div className="cta-button group">
        <div className="bg-circle" />

        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" loading="lazy" alt="arrow" />
        </div>
      </div>
    </a>
  );
};

export default Button;
