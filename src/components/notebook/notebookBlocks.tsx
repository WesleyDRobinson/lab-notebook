import {renderBlock} from "../blocks";
import {Block} from "../blocks/interfaces.ts";
import {useState} from "react";

interface NotebookBlocksProps {
    blocks: Block[]
}

interface NewBlockProps {
    handleClick: () => void
}

const NewBlockButton = ({handleClick}: NewBlockProps) => (
    <button className="db w-33 mh2 bn br3 bg-white-70 pointer" onClick={handleClick}>+</button>
)

export const NewBlockHidden = ({handleClick}: NewBlockProps) => {
    const [show, setShow] = useState(false);
    const handleMouseEnter = () => setShow(true);
    const handleMouseLeave = () => setShow(false);
    const classname = `flex items-center h1`
    return (
        <div className={classname} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            {show && <NewBlockButton handleClick={handleClick}/>}
        </div>
    );
}

export const NotebookBlocks = ({blocks}: NotebookBlocksProps) => {
    // const [currentBlocks, setCurrentBlocks] = useState(blocks);
    const [ordering, setOrdering] = useState(false);
    const handleReorder = () => {
        setOrdering(!ordering);
    }

    const [versionViewing, setVersionViewing] = useState(false);
    const handleVersion = () => {
        setVersionViewing(!versionViewing);
    }

    const handleNewBlock = () => {
        console.log("open dialog to create new block");
        // // new block creation dialog
        //
        // // new block creation wizard
        // const newBlock = {
        //     id: `block${Date.now()}`,
        //     content: '',
        //     position: blocks.length + 1,
        //     created_at: new Date().toISOString(),
        //     updated_at: new Date().toISOString()
        // };
        // // Add the new block to the blocks array
        // setCurrentBlocks(curr => [...curr, newBlock]);
        // // Update the state or make an API call to save the new block
        // console.log("New block created:", newBlock);
    }

    // would be fetched from /versions endpoints
    const notebookVersions = [
        {
            id: 'version-2',
            time: '2025-01-15T08:30Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },
        {
            id: 'version-1',
            time: '2025-01-15T08:30Z',
            user: 'Wesley Robinson',
            action: 'Published'
        },
        {
            id: 'version-3',
            time: '2025-01-15T08:30Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },
        {
            id: 'version-4',
            time: '2025-01-15T09:00Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },
        {
            id: 'version-5',
            time: '2025-01-15T09:30Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },
        {
            id: 'version-6',
            time: '2025-01-15T10:00Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },
        {
            id: 'version-7',
            time: '2025-01-15T10:30Z',
            user: 'Wesley Robinson',
            action: 'Published'
        },
        {
            id: 'version-8',
            time: '2025-01-15T11:00Z',
            user: 'Wesley Robinson',
            action: 'Autosave'
        },

    ]

    return (
        <div className="relative">
            <div className="w-100 mw8 center">
                <div className="br3 ph2 bg-light-green">
                    <div className="flex flex-column items-center">
                        {blocks.map(b => (
                            <div className="w-100"
                                 style={{order: b.position}}
                                 key={b.id}>

                                {renderBlock({block: b, ordering})}

                                <NewBlockHidden handleClick={handleNewBlock}/>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute top-0 right-0">
                    <div className="bg-black-50 near-white pa2 br2 pointer tc" onClick={handleReorder}>
                        Edit Order
                    </div>
                    <div className="mt2 bg-black-50 near-white pa2 br2 pointer tc" onClick={handleVersion}>
                        Version History
                    </div>
                </div>
            </div>
            {versionViewing && <div className="absolute top-2 right-0 w5 h-50 bg-light-gray br2">
                <div className="flex justify-between items-center pa1 mt1">
                    <div>Notebook Version History</div>
                    <div className="dib ph2 pv1 outline br2 pointer" onClick={handleVersion}>Close</div>
                </div>
                <hr/>
                <div className="flex flex-column-reverse">
                    {/* Version history */}
                    {notebookVersions.map(v => (
                        <div key={v.id} className="flex justify-between w-100 f7 pv2 pointer hover-bg-black-30">
                            <span className="ph1 ">{v.time}</span>
                            <span className="ph1">{v.user}</span>
                            <span className="ph1">{v.action}</span>
                        </div>
                    ))}
                </div>
            </div>}
        </div>
    );
}
