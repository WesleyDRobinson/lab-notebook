import {Notebook} from './notebook.tsx';

interface NotebookTabsProps {
    notebooks?: Notebook[];
}

export const NotebookTabs = ({notebooks}: NotebookTabsProps) => (
    <div className="mw9 center ph3 pv1 bg-green br4 br--top">
    <div className="flex items-center justify-between">
        {notebooks!.map(({title}) => (
            <div key={title} className="flex-grow-1">
                <span className="br2 ph2 pv1 bg-light-gray f7 pointer">{title}</span>
            </div>))}
        <div className="">
            <button className="br2 ba b--white-70 ph2 pv1 bg-green pointer">
                <span className="f7 white">+ New Notebook</span>
            </button>
        </div>
    </div>
</div>);
