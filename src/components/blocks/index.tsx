import {ParagraphBlock} from './ParagraphBlock';
import {ListBlock} from './ListBlock';
import {ChecklistBlock} from './ChecklistBlock';
import {ChemicalDrawingBlock} from './ChemicalDrawingBlock';
import {
    Block,
    ParagraphBlock as ParagraphBlockType,
    ListBlock as ListBlockType,
    ChecklistBlock as ChecklistBlockType,
    ChemicalDrawingBlock as ChemicalDrawingBlockType,
    ChecklistItem,
} from './interfaces';

interface RenderBlockProps {
    block: Block | ParagraphBlockType | ListBlockType | ChecklistBlockType | ChecklistItem | ChemicalDrawingBlockType;
    ordering?: boolean
}

export const renderBlock = ({block, ordering}: RenderBlockProps) => {
    let Component;
    switch (block.type) {
        default:
        case 'paragraph':
            Component = <ParagraphBlock block={block as ParagraphBlockType}/>
            break;
        case 'list':
            Component = <ListBlock block={block as ListBlockType} ordering={!!ordering}/>
            break;
        case 'checklist':
            Component = <ChecklistBlock block={block as ChecklistBlockType} ordering={!!ordering}/>
            break;
        case 'chemical':
            Component = <ChemicalDrawingBlock block={block as ChemicalDrawingBlockType}/>
            break;
    }
    return <div className="flex">
        <div className="flex-grow-1">{Component}</div>
        {ordering && <div className="pa3 flex justify-center items-center pointer">...</div>}
    </div>;
}
