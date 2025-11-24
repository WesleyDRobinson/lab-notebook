import mongoose, { Schema, Document, Model } from 'mongoose';
import { nanoid } from 'nanoid';

export interface INotebookVersion {
  blocks: string[];
  updated_at: Date;
  action: 'autosave' | 'published' | 'manual';
  user_id?: string;
}

export interface INotebook extends Document {
  notebook_id: string;
  title: string;
  user_id: string;
  blocks: string[];
  policies?: {
    canEdit?: string[];
    canView?: string[];
  };
  created_at: Date;
  updated_at: Date;
  previous_blocks: INotebookVersion[];
  deleted: boolean;
}

const notebookVersionSchema = new Schema<INotebookVersion>(
  {
    blocks: { type: [String], required: true },
    updated_at: { type: Date, required: true },
    action: {
      type: String,
      enum: ['autosave', 'published', 'manual'],
      default: 'autosave',
    },
    user_id: { type: String },
  },
  { _id: false }
);

const notebookSchema = new Schema<INotebook>(
  {
    notebook_id: {
      type: String,
      required: true,
      unique: true,
      default: () => `notebook_${nanoid()}`,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    user_id: {
      type: String,
      required: true,
      index: true,
    },
    blocks: {
      type: [String],
      default: [],
    },
    policies: {
      canEdit: { type: [String], default: undefined },
      canView: { type: [String], default: undefined },
    },
    previous_blocks: {
      type: [notebookVersionSchema],
      default: [],
    },
    deleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

// Indexes for performance
notebookSchema.index({ user_id: 1, deleted: 1 });
notebookSchema.index({ created_at: -1 });

// Pre-save middleware to track versions
notebookSchema.pre('save', function (next) {
  if (this.isModified('blocks') && !this.isNew) {
    this.previous_blocks.push({
      blocks: [...this.blocks],
      updated_at: new Date(),
      action: 'autosave',
      user_id: this.user_id,
    });

    // Keep only last 50 versions in document
    if (this.previous_blocks.length > 50) {
      this.previous_blocks = this.previous_blocks.slice(-50);
    }
  }
  next();
});

const Notebook: Model<INotebook> = mongoose.model<INotebook>('Notebook', notebookSchema);

export default Notebook;
