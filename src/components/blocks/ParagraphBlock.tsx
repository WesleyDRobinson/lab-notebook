import {useInput} from "@geist-ui/core";
import {useEffect} from "react";
import {useDebounce} from 'use-debounce';
import {ParagraphBlock as ParagraphBlockType} from './interfaces';

interface ParagraphBlockProps {
    block: ParagraphBlockType;
}

export const ParagraphBlock: React.FC<ParagraphBlockProps> = ({block}) => {
    const {state, bindings} = useInput(block.content)

    const [debouncedValue] = useDebounce(state, 600);

    useEffect(() => {
        console.log(debouncedValue)
    }, [debouncedValue])

    return (<div className="pa1 bg-blue ma2 br3">
        <textarea className="w-100 flex w-full br2 bn ph3 pv2 f6" {...bindings}/>
    </div>)
}
