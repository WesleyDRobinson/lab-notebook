import {ListBlock as ListBlockType} from './interfaces';
import {renderBlock} from './index';
import {NewBlockHidden} from "../notebook/notebookBlocks.tsx";

interface ListBlockProps {
    block: ListBlockType;
    ordering: boolean;
}

export const ListBlock: React.FC<ListBlockProps> = ({block, ordering}) => {
    return (
        <div className="pa2 bg-green ba bw2 b--black-30  ma2 br3">
            <h4 className="ma2 fw5 avenir">{block.content}</h4>
            <ul className="list ph0 br3">
                {block.items.map(item => (
                    <li key={item.id} className="pa2">
                        {renderBlock({block: item, ordering})}
                    </li>
                ))}
                <li className="pa2">
                    <NewBlockHidden handleClick={() => {console.log('create new ListItem')}}/>
                </li>
            </ul>
        </div>
    );
};
