import { useEffect, useState } from "react";

const lines = [
  ">> Initializing system...",
  ">> Loading AI modules...",
  ">> Compiling code...",
  ">> Ready."
];

export default function CodeAnimation() {
  const [display, setDisplay] = useState("");
  const [line, setLine] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (line >= lines.length) return;

    const timeout = setTimeout(() => {
      setDisplay(prev => prev + lines[line][char]);
      setChar(char + 1);

      if (char >= lines[line].length) {
        setDisplay(prev => prev + "\n");
        setLine(line + 1);
        setChar(0);
      }
    }, 40);

    return () => clearTimeout(timeout);
  }, [char, line]);

  return (
    <pre className="code-box">
      {display}
    </pre>
  );
}
