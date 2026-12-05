import { useState } from "react";
import { createPortal } from "react-dom";
import Media from "./Media";

export default function PreviewLink({ href, image, className, children }) {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0 });

  const move = (event) =>
    setPosition({ left: event.clientX, top: event.clientY - 90 });

  const show = (event) => {
    move(event);
    setVisible(true);
  };
  const hide = () => setVisible(false);

  return (
    <>
      <a
        className={className}
        href={href}
        onMouseEnter={show}
        onMouseMove={move}
        onMouseLeave={hide}
        onBlur={hide}
      >
        {children}
      </a>
      {createPortal(
        <div
          className={`hover-preview${visible ? " visible" : ""}`}
          style={position}
          aria-hidden="true"
        >
          <div className="hover-preview-inner">
            <Media src={image} className="hp-media" loading="eager" />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
