import { Client } from "@notionhq/client";

export type NotionSyncedNote = {
  title: string;
  slug: string;
  summary: string;
  publishedAt: string;
  tags: string[];
  content: string;
  draft: boolean;
  source: "notion";
};

function plainText(rich: { plain_text: string }[] | undefined): string {
  return (rich || []).map((chunk) => chunk.plain_text).join("");
}

export async function fetchNotionNotes(databaseId: string, apiKey: string): Promise<NotionSyncedNote[]> {
  const notion = new Client({ auth: apiKey });

  const response = await notion.databases.query({
    database_id: databaseId,
    sorts: [{ property: "publishedAt", direction: "descending" }]
  });

  const notes: NotionSyncedNote[] = [];

  for (const page of response.results) {
    if (!("properties" in page)) continue;
    const props = page.properties as Record<string, any>;

    const title = plainText(props.title?.title) || "Untitled";
    const slug = props.slug?.rich_text?.[0]?.plain_text || title.toLowerCase().replace(/\s+/g, "-");
    const summary = props.summary?.rich_text?.[0]?.plain_text || "";
    const publishedAt = props.publishedAt?.date?.start || new Date().toISOString();
    const tags = (props.tags?.multi_select || []).map((tag: any) => tag.name);
    const draft = props.draft?.checkbox || false;

    const blocks = await notion.blocks.children.list({ block_id: page.id });
    const contentLines: string[] = [];

    for (const block of blocks.results) {
      if (!("type" in block)) continue;
      const type = block.type;

      if (type === "paragraph") {
        contentLines.push(plainText((block as any).paragraph.rich_text));
      } else if (type === "heading_1") {
        contentLines.push(`# ${plainText((block as any).heading_1.rich_text)}`);
      } else if (type === "heading_2") {
        contentLines.push(`## ${plainText((block as any).heading_2.rich_text)}`);
      } else if (type === "heading_3") {
        contentLines.push(`### ${plainText((block as any).heading_3.rich_text)}`);
      } else if (type === "bulleted_list_item") {
        contentLines.push(`- ${plainText((block as any).bulleted_list_item.rich_text)}`);
      } else if (type === "numbered_list_item") {
        contentLines.push(`1. ${plainText((block as any).numbered_list_item.rich_text)}`);
      } else if (type === "code") {
        const text = plainText((block as any).code.rich_text);
        const lang = (block as any).code.language || "text";
        contentLines.push(`\n\`\`\`${lang}\n${text}\n\`\`\`\n`);
      }
    }

    notes.push({
      title,
      slug,
      summary,
      publishedAt,
      tags,
      content: contentLines.join("\n\n"),
      draft,
      source: "notion"
    });
  }

  return notes.filter((note) => !note.draft);
}
