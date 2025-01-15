import {Block} from '../blocks/interfaces.ts';
import {NotebookBlocks} from "./notebookBlocks.tsx";
import {NotebookTabs} from "./notebookTabs.tsx";
import {useNotebook} from "../../hooks/useNotebook.tsx";

export interface Notebook {
    id: string;
    title: string;
    blocks: Block[]; // Array of Blocks
    created_at: string;
    updated_at: string;
    previous_blocks: Block[]
}

export const Notebook = () => {
    const {notebook} = useNotebook('34')

    return <div className="h-100 bg-washed-green br4">
        <NotebookTabs notebooks={[notebook]}/>

        <div className="pa3 bg-washed-green h-100 bt bw2 b--dark-green">
            <NotebookBlocks blocks={notebook.blocks}/>
        </div>

    </div>
}
