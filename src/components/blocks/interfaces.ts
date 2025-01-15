export interface Block {
    id: string;
    type: string; // e.g., paragraph, list, checklist, chemical drawing
    position?: number; // Integer indicating the order in a notebook
    parent_block_id?: string; // Optional for hierarchical relationships
    created_at: string;
    updated_at?: string;
    content?: unknown; // Optional content for different block types
    items?: Block[] | ChecklistItem[]; // Optional items for list blocks
}

export interface ParagraphBlock extends Block {
    type: 'paragraph';
    content: string; // Content specific to paragraph block
}

export interface ListBlock extends Block {
    type: 'list';
    content?: string;
    items: Block[];
}

export interface ChecklistItem extends Block {
    completed: boolean;
    content: string;
}

export interface ChecklistBlock extends Block {
    type: 'checklist';
    content: string;
    items: ChecklistItem[];
}

export interface ChemicalDrawingBlock extends Block {
    type: 'chemical';
    content: any; // This could be a URL or base64 encoded string of the chemical drawing
}