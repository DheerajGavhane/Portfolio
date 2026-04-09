import React, { useEffect, useState } from "react";

function TypingText({ text, speed = 55, pause = 1200 }) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!isDeleting && index < text.length) {
          setDisplayed(text.slice(0, index + 1));
          setIndex((prev) => prev + 1);
          return;
        }

        if (!isDeleting && index === text.length) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && index > 0) {
          setDisplayed(text.slice(0, index - 1));
          setIndex((prev) => prev - 1);
          return;
        }

        setIsDeleting(false);
      },
      isDeleting ? speed / 2 : index === text.length ? pause : speed
    );

    return () => clearTimeout(timeout);
  }, [index, isDeleting, pause, speed, text]);

  return (
    <span className="inline-flex items-center">
      {displayed}
      <span className="ml-1 h-6 w-[2px] animate-pulse bg-cyan-300" />
    </span>
  );
}

export default TypingText;
