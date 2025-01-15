import {useEffect, useState} from "react";
import {Notebook} from "../components/notebook/notebook.tsx";

export const useNotebook = (id: string = '1'): { notebook: Notebook } => {
    const [notebook, setNotebook] = useState<Notebook>({
        id,
        title: 'Default Notebook',
        blocks: [],
        created_at: '2025-01-01',
        updated_at: '2025-01-01',
        previous_blocks: []
    })

    useEffect(() => {
        const fetchNotebook = async () => {
            try {
                // const response = await fetch(`https://api.example.com/notebook/${id}`)
                const response = await fetch('/data/notebook.json')
                const data = await response.json()
                setNotebook(data)
            } catch (e) {
                console.error(e)
            }
        }
        fetchNotebook()
    }, [id])

    return {notebook}
}