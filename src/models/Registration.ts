import mongoose, { Document, Schema } from 'mongoose';

export interface IRegistration extends Document {
  name: string;
  age: number;
  email: string;
  phone: string;
  category: 'vocalist' | 'guitarist' | 'lyricist';
  experience: string;
  expectations: string;
  createdAt: Date;
}

const RegistrationSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [14, 'Age must be at least 14'],
    max: [25, 'Age must be at most 25'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email'],
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['vocalist', 'guitarist', 'lyricist'],
  },
  experience: {
    type: String,
    required: [true, 'Experience is required'],
    trim: true,
  },
  expectations: {
    type: String,
    required: [true, 'Expectations are required'],
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Registration || mongoose.model<IRegistration>('Registration', RegistrationSchema);
