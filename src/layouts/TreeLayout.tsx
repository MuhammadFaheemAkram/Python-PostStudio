import type { TreeLayoutData, TreeNode } from '../types/post';

function Node({ node }: { node: TreeNode }) {
  return (
    <li className={`tree-node ${node.highlighted ? 'tree-node-on' : ''}`}>
      <div className="tree-row">
        <span className="tree-label">{node.label}</span>
        {node.kind ? <span className="tree-kind">{node.kind}</span> : null}
        {node.note ? <span className="tree-note"># {node.note}</span> : null}
      </div>
      {node.children?.length ? (
        <ul className="tree-children">
          {node.children.map((child, index) => (
            <Node key={`${child.label}-${index}`} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * Nested nodes joined by connector lines. Folders, packages, layers, routers:
 * anything with a parent and children.
 */
export function TreeLayout({ data }: { data: TreeLayoutData }) {
  return (
    <div>
      <ul className="tree-root">
        {data.roots.map((root, index) => (
          <Node key={`${root.label}-${index}`} node={root} />
        ))}
      </ul>
      {data.note ? <p className="layout-note">{data.note}</p> : null}
    </div>
  );
}
