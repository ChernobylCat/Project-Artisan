"use server";

import ContactModel from "@/lib/database/models/contact.model";
import { connectToDatabase } from "@/lib/database/mongoose";

export const createContact = async (contact: CreateContactParams) => {
  try {
    await connectToDatabase();
    const newContact = await ContactModel.create(contact);
    return JSON.parse(JSON.stringify(newContact));
  } catch (error) {
    console.error(error);
    throw new Error(JSON.stringify(error));
  }
};
