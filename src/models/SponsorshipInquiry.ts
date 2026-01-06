import mongoose, { Document, Schema } from 'mongoose';

export interface ISponsorshipInquiry extends Document {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  sponsorshipTier: 'diamond' | 'gold' | 'silver' | 'bronze';
  message: string;
  createdAt: Date;
}

const SponsorshipInquirySchema: Schema = new Schema({
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  contactPerson: {
    type: String,
    required: [true, 'Contact person name is required'],
    trim: true,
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
  sponsorshipTier: {
    type: String,
    required: [true, 'Sponsorship tier is required'],
    enum: ['diamond', 'gold', 'silver', 'bronze'],
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.SponsorshipInquiry || mongoose.model<ISponsorshipInquiry>('SponsorshipInquiry', SponsorshipInquirySchema);
