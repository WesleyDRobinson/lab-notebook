import {useState} from "react";
import {ChecklistBlock as ChecklistBlockType, ChecklistItem} from './interfaces';
import {NewBlockHidden} from "../notebook/notebookBlocks.tsx";
import {renderBlock} from "./index.tsx";

interface ChecklistBlockProps {
    block: ChecklistBlockType;
    ordering?: boolean;
}

export const ChecklistBlock: React.FC<ChecklistBlockProps> = ({block, ordering}) => {
    const [items, setItems] = useState<ChecklistItem[]>(block.items);

    const toggleItemCompletion = (id: string) => {
        setItems(items.map(item => {
            return item.id === id ? {...item, completed: !item.completed} : item
        }));
    };

    return (
        <div className="pa2 bg-blue ma2 br3 ba bw2 b--black-30">
            <h4 className="ma2 fw5 avenir">{block.content}</h4>
            <ul className="list ph0 br3">
                {items.map((item: ChecklistItem, index: number) => (
                    <li key={item.id} className="ml2 pa2 hover-bg-white-20 br2 flex">
                        <input
                            id={'check' + index}
                            className="pa2 pointer"
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => toggleItemCompletion(item.id)}
                        />
                        <label htmlFor={'check' + index} className="w-100 ml2 pa2 lh-copy pointer">
                            {renderBlock({block: item, ordering})}
                        </label>
                    </li>
                ))}
                <li className="pa2">
                    <NewBlockHidden handleClick={() => {console.log('create new ChecklistItem')}}/>
                </li>
            </ul>
        </div>
    );
};
