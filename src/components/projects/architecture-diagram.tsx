import type { DiagramEdge, DiagramNode } from "@/types/content";
import { Meta } from "@/components/ui/meta";

interface ArchitectureDiagramProps {
  title: string;
  summary: string;
  nodes?: DiagramNode[];
  edges?: DiagramEdge[];
  placeholderLabel?: string;
}

const NODE_WIDTH = 160;
const NODE_HEIGHT = 64;

export function ArchitectureDiagram({
  title,
  summary,
  nodes = [],
  edges = [],
  placeholderLabel,
}: ArchitectureDiagramProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));

  return (
    <div className="space-y-5">
      <p className="prose-editorial text-body text-muted-foreground">
        {summary}
      </p>

      {nodes.length > 0 ? (
        <figure className="rounded-sm border border-border bg-surface p-4 md:p-6">
          {placeholderLabel ? (
            <Meta as="p" className="mb-3">
              {placeholderLabel}
            </Meta>
          ) : null}
          <svg
            viewBox="0 0 740 245"
            role="img"
            aria-label={`${title}: ${summary}`}
            className="h-auto w-full"
          >
            <title>{title}</title>
            <desc>{summary}</desc>

            <defs>
              <marker
                id="arch-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brand-strong)" />
              </marker>
            </defs>

            {edges.map((edge) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) {
                return null;
              }
              const x1 = from.x + NODE_WIDTH / 2;
              const y1 = from.y;
              const x2 = to.x - NODE_WIDTH / 2;
              const y2 = to.y;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2 - 8;

              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="var(--brand-strong)"
                    strokeWidth="1.5"
                    markerEnd="url(#arch-arrow)"
                  />
                  {edge.label ? (
                    <text
                      x={mx}
                      y={my}
                      textAnchor="middle"
                      fill="var(--muted-foreground)"
                      fontFamily="var(--font-mono)"
                      fontSize="11"
                    >
                      {edge.label}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {nodes.map((node) => (
              <g key={node.id}>
                <rect
                  x={node.x - NODE_WIDTH / 2}
                  y={node.y - NODE_HEIGHT / 2}
                  width={NODE_WIDTH}
                  height={NODE_HEIGHT}
                  rx="4"
                  fill="var(--background)"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
                <text
                  x={node.x}
                  y={node.sublabel ? node.y - 4 : node.y + 4}
                  textAnchor="middle"
                  fill="var(--foreground)"
                  fontFamily="var(--font-sans)"
                  fontSize="14"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                {node.sublabel ? (
                  <text
                    x={node.x}
                    y={node.y + 16}
                    textAnchor="middle"
                    fill="var(--muted-foreground)"
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                  >
                    {node.sublabel}
                  </text>
                ) : null}
              </g>
            ))}
          </svg>
        </figure>
      ) : null}
    </div>
  );
}
