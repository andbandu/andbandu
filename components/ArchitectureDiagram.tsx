import type { ArchitectureNode } from "@/data/projects";

export function ArchitectureDiagram({ nodes }: { nodes: ArchitectureNode[] }) {
  return (
    <div className="border-y border-[#1e1e22] py-6">
      <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
        Architecture Flow
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, index) => (
          <div key={node.stage} className="border-l border-[#26262a] pl-4">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#F04E4E]">
              <span>{node.stage}</span>
              {index < nodes.length - 1 && (
                <span className="hidden text-[#737373] lg:inline" aria-hidden="true">
                  →
                </span>
              )}
            </div>
            <h3 className="mt-1.5 text-sm font-medium text-white">
              {node.component}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A3A3A3]">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
