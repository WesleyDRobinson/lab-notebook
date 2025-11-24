import { useInput } from "@geist-ui/core";
import { useEffect, useState } from "react";
import { useDebounce } from 'use-debounce';
import { Block } from '../../types';
import { useNotebookContext } from '../../context/NotebookContext';

interface ParagraphBlockProps {
    block: Block;
}

export const ParagraphBlock: React.FC<ParagraphBlockProps> = ({ block }) => {
    const { state, bindings } = useInput(String(block.content || ''));
    const [debouncedValue] = useDebounce(state, 600);
    const { updateBlock } = useNotebookContext();
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const saveContent = async () => {
            if (debouncedValue !== block.content && (block.block_id || block.id)) {
                setSaving(true);
                try {
                    await updateBlock(block.block_id || block.id!, { content: debouncedValue });
                } catch (error) {
                    // Error is handled by context
                } finally {
                    setSaving(false);
                }
            }
        };

        saveContent();
    }, [debouncedValue]);

    return (
        <div className="pa1 bg-blue ma2 br3 relative">
            <textarea className="w-100 flex w-full br2 bn ph3 pv2 f6" {...bindings} />
            {saving && (
                <span className="absolute top-0 right-0 pa2 f7 dark-gray">
                    Saving...
                </span>
            )}
        </div>
    );
}
