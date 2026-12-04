import Markdown, { type Components } from "react-markdown";

const COMPONENTS: Components = {
  img: ({ alt }) => <>{alt}</>,
};

export function MarkdownText({ text }: { text: string }) {
  return (
    <div className="prose prose-sm prose-zinc dark:prose-invert max-w-full min-w-0 prose-code:before:content-none prose-code:after:content-none">
      <Markdown components={COMPONENTS}>{text}</Markdown>
    </div>
  );
}
