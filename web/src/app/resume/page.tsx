import { MarkdownRenderer } from "@/components/markdown-renderer";
import { getResumeMarkdown } from "@/lib/content";

export default function ResumePage() {
  const content = getResumeMarkdown();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-8 text-4xl font-bold tracking-tight">Resume</h1>
      <MarkdownRenderer content={content} />
    </div>
  );
}
