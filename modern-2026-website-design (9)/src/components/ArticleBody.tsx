/**
 * Renderiza el contenido de un artículo escrito en un formato sencillo:
 * - Líneas que empiezan con "## " se muestran como subtítulos.
 * - Líneas que empiezan con "- " se agrupan como lista con viñetas.
 * - El resto son párrafos normales.
 * Los párrafos se separan con líneas en blanco.
 */
export default function ArticleBody({ content }: { content: string }) {
  const blocks = content.split("\n").filter((line) => line.trim() !== "");
  const elements: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={key} className="my-4 space-y-2 pl-1">
          {listBuffer.map((item, i) => (
            <li key={i} className="flex gap-3 text-navy-500">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  blocks.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) {
      flushList(`list-${i}`);
      elements.push(
        <h2 key={i} className="mt-8 mb-3 font-display text-xl font-bold text-navy-900">
          {trimmed.replace("## ", "")}
        </h2>
      );
    } else if (trimmed.startsWith("- ")) {
      listBuffer.push(trimmed.replace("- ", ""));
    } else {
      flushList(`list-${i}`);
      elements.push(
        <p key={i} className="mb-4 leading-relaxed text-navy-500">
          {trimmed}
        </p>
      );
    }
  });
  flushList("list-final");

  return <div className="text-[0.95rem]">{elements}</div>;
}
