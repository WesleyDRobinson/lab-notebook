import {useState, useRef, useEffect} from "react";
// @ts-ignore - TS7016: Could not find a declaration file for module react-chemdoodle.
import {SketcherCanvas} from 'react-chemdoodle';
import {ChemicalDrawingBlock as ChemicalDrawingBlockType} from './interfaces';

interface ChemicalDrawingBlockProps {
    block: ChemicalDrawingBlockType;

}

export const ChemicalDrawingBlock: React.FC<ChemicalDrawingBlockProps> = ({block}) => {
    const [loaded, setLoaded] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current && !loaded) {
            setLoaded(true)
        }

        if (block.content) {
            // todo -- load the molecule from block.content
        }
    }, []);

    const canvasOption = {
        oneMolecule: true,
        includeToolbar: true
    }

    // todo -- capture UserEvents via the `checksOnAction` function from "sketcher" save the molecule changes to the block.content
    //      https://web.chemdoodle.com/tutorial/advanced/sketcher-listening-to-user-changes
    // const onChange = () => {

    // demo/POC uses a React wrapper component, which does not expose this binding;
    // React doesn't work well with raw Chemdoodle web component (requires patch)
    //
    // more reasoning:
    // https://github.com/melaniebrgr/react-chemdoodleweb/blob/main/docs/note/note-sketcher-debugging.md
    // }

    return (
        <div className="pa2 bg-light-blue ba bw2 b--black-30 ma2 br3">
            <SketcherCanvas id='sketcher-zero' width={600} height={350} canvasOptions={canvasOption}/>
        </div>
    );
};
