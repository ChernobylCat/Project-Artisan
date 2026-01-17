import { model, models, Schema } from "mongoose";

const contactSchema = new Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  project_description: {
    type: String,
    required: true,
  },
  hear_from: {
    type: String,
    required: true,
  },
  what_service: {
    type: String,
    required: true,
  },
  start_when: {
    type: String,
    required: true,
  },
  deadline_when: {
    type: String,
    required: true,
  },
  reqs_is_ready: {
    type: String,
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const ContactModel = models.Contact ?? model("Contact", contactSchema);
export default ContactModel;
