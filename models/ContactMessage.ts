import { model, models, Schema } from "mongoose";

export type ContactMessageRecord = {
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: Date;
  read: boolean;
};

const ContactMessageSchema = new Schema<ContactMessageRecord>(
  {
    name: { type: String, required: true, maxlength: 120 },
    email: { type: String, required: true, maxlength: 254 },
    phone: { type: String, required: true, maxlength: 40 },
    message: { type: String, required: true, minlength: 5, maxlength: 5000 },
    submittedAt: { type: Date, required: true, default: Date.now },
    read: { type: Boolean, required: true, default: false },
  },
  { versionKey: false, collection: "contact_messages" },
);

ContactMessageSchema.index({ submittedAt: -1 });

export const ContactMessageModel =
  models.ContactMessage ??
  model<ContactMessageRecord>("ContactMessage", ContactMessageSchema);
