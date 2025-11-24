import mongoose, { Schema, Document, Model } from 'mongoose';
import { nanoid } from 'nanoid';

export interface IBlockVersion {
  content: any;
  updated_at: Date;
  position?: number;
  parent_block_id?: string;
}

export interface IBlock extends Document {
  block_id: string;
  type: 'paragraph' | 'list' | 'checklist' | 'chemical';
  content: any;
  items?: any[];
  notebook_id: string;
  parent_block_id?: string;
  position: number;
  policies?: {
    canEdit?: string[];
    canView?: string[];
  };
  created_at: Date;
  updated_at: Date;
  previous_content: IBlockVersion[];
  deleted: boolean;
}

const blockVersionSchema = new Schema<IBlockVersion>(
  {
    content: { type: Schema.Types.Mixed, required: true },
    updated_at: { type: Date, required: true },
    position: { type: Number },
    parent_block_id: { type: String },
  },
  { _id: false }
);

const blockSchema = new Schema<IBlock>(
  {
    block_id: {
      type: String,
      required: true,
      unique: true,
      default: () => `block_${nanoid()}`,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['paragraph', 'list', 'checklist', 'chemical'],
    },
    content: {
      type: Schema.Types.Mixed,
      required: true,
    },
    items: {
      type: [Schema.Types.Mixed],
      default: undefined,
    },
    notebook_id: {
      type: String,
      required: true,
      index: true,
    },
    parent_block_id: {
      type: String,
      index: true,
    },
    position: {
      type: Number,
      required: true,
      default: 0,
    },
    policies: {
      canEdit: { type: [String], default: undefined },
      canView: { type: [String], default: undefined },
    },
    previous_content: {
      type: [blockVersionSchema],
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
blockSchema.index({ notebook_id: 1, deleted: 1 });
blockSchema.index({ notebook_id: 1, position: 1 });

// Pre-save middleware to track versions
blockSchema.pre('save', function (next) {
  if (this.isModified('content') && !this.isNew) {
    this.previous_content.push({
      content: this.get('content', null, { getters: false }),
      updated_at: new Date(),
      position: this.position,
      parent_block_id: this.parent_block_id,
    });

    // Keep only last 100 versions in document (can move older ones to cold storage)
    if (this.previous_content.length > 100) {
      this.previous_content = this.previous_content.slice(-100);
    }
  }
  next();
});

const Block: Model<IBlock> = mongoose.model<IBlock>('Block', blockSchema);

export default Block;
