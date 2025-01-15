import { createBlock, getNotebook } from './base.js';

(async function () {
    const notebookId = 'notebook1736816360757';

    // Find the notebook
    const foundNotebook = await getNotebook(notebookId);
    console.log(foundNotebook);

    // Define the blocks to be added
    const blocks = [
        {
            id: 'bl1',
            type: 'paragraph',
            content: 'Welcome to the world of radical innovations!',
            position: 1,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl2',
            type: 'paragraph',
            content: 'Here, we explore groundbreaking ideas.',
            position: 2,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl3',
            type: 'paragraph',
            content: 'Join us on this journey of discovery.',
            position: 3,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl4',
            type: 'list',
            content: 'Key Topics:',
            items: [
                {
                    id: 'bl4-1',
                    type: 'paragraph',
                    content: 'Artificial Intelligence',
                    position: 1,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl4-2',
                    type: 'paragraph',
                    content: 'Quantum Computing',
                    position: 2,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl4-3',
                    type: 'paragraph',
                    content: 'Blockchain Technology',
                    position: 3,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                }
            ],
            position: 4,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl6',
            type: 'list',
            content: 'Innovative Projects:',
            items: [
                {
                    id: 'bl6-1',
                    type: 'paragraph',
                    content: 'Project Alpha: AI-driven Healthcare',
                    position: 1,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl6-2',
                    type: 'paragraph',
                    content: 'Project Beta: Quantum Internet',
                    position: 2,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl6-3',
                    type: 'paragraph',
                    content: 'Project Gamma: Decentralized Finance',
                    position: 3,
                    created_at: '2025-01-11T09:07:29.298Z',
                    updated_at: '2025-01-11T09:07:29.298Z'
                }
            ],
            position: 6,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl7',
            type: 'checklist',
            content: 'To-Do List:',
            items: [
                {
                    id: 'bl7-1',
                    type: 'checklist',
                    content: 'Research AI Ethics',
                    completed: false,
                    created_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl7-2',
                    type: 'checklist',
                    content: 'Develop Quantum Algorithms',
                    completed: true,
                    created_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl7-3',
                    type: 'checklist',
                    content: 'Test Blockchain Security',
                    completed: false,
                    created_at: '2025-01-11T09:07:29.298Z'
                }
            ],
            position: 7,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'bl8',
            type: 'checklist',
            content: 'Milestones:',
            items: [
                {
                    id: 'bl8-1',
                    type: 'checklist',
                    content: 'Launch AI Healthcare App',
                    completed: true,
                    created_at: '2025-01-11T09:07:29.298Z'
                },
                {
                    id: 'bl8-2',
                    type: 'checklist',
                    content: 'Deploy Quantum Network',
                    completed: false,
                    created_at: '2025-01-11T09:07:29.298Z'
                }
            ],
            position: 8,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        },
        {
            id: 'cd-bl2',
            type: 'chemical',
            content: '',
            position: 9,
            created_at: '2025-01-11T09:07:29.298Z',
            updated_at: '2025-01-11T09:07:29.298Z'
        }
    ];

    // Add blocks to the notebook
    for (const block of blocks) {
        await createBlock(block);
    }

    console.log('Blocks added to the notebook');
}());