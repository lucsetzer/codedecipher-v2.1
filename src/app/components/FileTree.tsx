import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, File } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

interface FileTreeItemProps {
  node: FileNode;
  depth?: number;
}

const FileTreeItem = ({ node, depth = 0 }: FileTreeItemProps) => {
  const [isOpen, setIsOpen] = useState(depth === 0);

  const toggleOpen = () => {
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div>
      <div
        className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-white/5 transition-colors rounded"
        style={{ paddingLeft: `${depth * 12 + 12}px` }}
        onClick={toggleOpen}
      >
        {node.type === 'folder' && (
          <span className="text-[#0cc0df]">
            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
        {node.type === 'folder' ? (
          <Folder size={16} className="text-[#0cc0df]" />
        ) : (
          <File size={16} className="text-[#e0e0e0]" />
        )}
        <span className="text-[#e0e0e0] text-sm">{node.name}</span>
      </div>
      {node.type === 'folder' && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeItem key={index} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileTree = () => {
  const fileStructure: FileNode[] = [
    {
      name: 'src',
      type: 'folder',
      children: [
        { name: 'components', type: 'folder', children: [
          { name: 'Button.js', type: 'file' },
          { name: 'Header.js', type: 'file' },
        ]},
        { name: 'utils', type: 'folder', children: [
          { name: 'calculateTotal.js', type: 'file' },
          { name: 'formatters.js', type: 'file' },
        ]},
        { name: 'index.js', type: 'file' },
      ],
    },
    {
      name: 'tests',
      type: 'folder',
      children: [
        { name: 'unit', type: 'folder', children: [
          { name: 'calculateTotal.test.js', type: 'file' },
        ]},
        { name: 'integration', type: 'folder', children: [] },
      ],
    },
    {
      name: 'docs',
      type: 'folder',
      children: [
        { name: 'README.md', type: 'file' },
        { name: 'API.md', type: 'file' },
      ],
    },
    {
      name: 'config',
      type: 'folder',
      children: [
        { name: 'webpack.config.js', type: 'file' },
        { name: '.eslintrc', type: 'file' },
      ],
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4">
        <h2 className="text-[#0cc0df] font-semibold mb-4">Project Files</h2>
        {fileStructure.map((node, index) => (
          <FileTreeItem key={index} node={node} />
        ))}
      </div>
    </div>
  );
};