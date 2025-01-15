import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import morgan from 'morgan';

const app = express();
app.use(bodyParser.json());
app.use(morgan('combined'));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Failed to connect to MongoDB', err);
});

// Define Mongoose schemas and models
const blockSchema = new mongoose.Schema({
    block_id: String,
    type: String,
    content: mongoose.Schema.Types.Mixed,
    created_at: String,
    updated_at: String
});

const notebookSchema = new mongoose.Schema({
    notebook_id: String,
    title: String,
    user_id: String,
    blocks: [String],
    created_at: String,
    updated_at: String
});

const Block = mongoose.model('Block', blockSchema);
const Notebook = mongoose.model('Notebook', notebookSchema);

// Create a Notebook
app.post('/api/notebooks', async (req, res) => {
    const { title, user_id } = req.body;
    const notebook = new Notebook({
        notebook_id: `notebook${Date.now()}`,
        title,
        user_id,
        blocks: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    });
    await notebook.save();
    res.status(201).json(notebook);
});

// Get a Notebook
app.get('/api/notebooks/:notebook_id', async (req, res) => {
    const notebook = await Notebook.findOne({ notebook_id: req.params.notebook_id });
    if (notebook) {
        res.json(notebook);
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// Retrieve a Notebook with Blocks
app.get('/api/notebooks/:notebook_id/full', async (req, res) => {
    const notebook = await Notebook.findOne({ notebook_id: req.params.notebook_id });
    if (notebook) {
        const blocks = await Block.find({ block_id: { $in: notebook.blocks } });
        res.json({ ...notebook.toObject(), blocks });
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// Update a Notebook
app.put('/api/notebooks/:notebook_id', async (req, res) => {
    const notebook = await Notebook.findOne({ notebook_id: req.params.notebook_id });
    if (notebook) {
        notebook.title = req.body.title;
        notebook.updated_at = new Date().toISOString();
        await notebook.save();
        res.json(notebook);
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// Delete a Notebook
app.delete('/api/notebooks/:notebook_id', async (req, res) => {
    const notebook = await Notebook.findOneAndDelete({ notebook_id: req.params.notebook_id });
    if (notebook) {
        res.json({ message: 'Notebook deleted' });
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// Get All Notebooks for User
app.get('/api/users/:user_id/notebooks', async (req, res) => {
    const notebooks = await Notebook.find({ user_id: req.params.user_id });
    res.json(notebooks);
});

// Reorder Blocks
app.put('/api/notebooks/:notebook_id/blocks/reorder', async (req, res) => {
    const notebook = await Notebook.findOne({ notebook_id: req.params.notebook_id });
    if (notebook) {
        notebook.blocks = req.body.ordered_block_ids;
        await notebook.save();
        res.json({ message: 'Blocks reordered' });
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// Create a Block
app.post('/api/blocks', async (req, res) => {
    const block = new Block({
        block_id: `block${Date.now()}`,
        ...req.body,
        created_at: new Date().toISOString()
    });
    await block.save();
    res.status(201).json(block);
});

// Update a Block
app.put('/api/blocks/:block_id', async (req, res) => {
    const block = await Block.findOne({ block_id: req.params.block_id });
    if (block) {
        block.content = req.body.content;
        block.updated_at = new Date().toISOString();
        await block.save();
        res.json(block);
    } else {
        res.status(404).json({ message: 'Block not found' });
    }
});

// Delete a Block
app.delete('/api/notebooks/:notebook_id/blocks/:block_id', async (req, res) => {
    const notebook = await Notebook.findOne({ notebook_id: req.params.notebook_id });
    if (notebook) {
        const blockIndex = notebook.blocks.indexOf(req.params.block_id);
        if (blockIndex !== -1) {
            notebook.blocks.splice(blockIndex, 1);
            await notebook.save();
            await Block.findOneAndDelete({ block_id: req.params.block_id });
            res.json({ message: 'Block deleted' });
        } else {
            res.status(404).json({ message: 'Block not found in notebook' });
        }
    } else {
        res.status(404).json({ message: 'Notebook not found' });
    }
});

// List Block Versions
app.get('/api/blocks/:block_id/versions', (req, res) => {
    // Placeholder for versioning logic
    res.json([]);
});

// Retrieve a Specific Block Version
app.get('/api/blocks/:block_id/versions/:updated_at', (req, res) => {
    // Placeholder for versioning logic
    res.json({});
});

// Restore a Block Version
app.post('/api/blocks/:block_id/versions/:version_number/restore', (req, res) => {
    // Placeholder for versioning logic
    res.json({});
});

// View Notebook Version History
app.get('/api/notebooks/:notebook_id/versions', (req, res) => {
    // Placeholder for versioning logic
    res.json([]);
});

// Retrieve a Specific Notebook Version
app.get('/api/notebooks/:notebook_id/versions/:version_number', (req, res) => {
    // Placeholder for versioning logic
    res.json({});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});