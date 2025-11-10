import Contact from "../models/Contact.js";

export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if(!name || !email || !message) return res.status(400).json({ success:false, message: "All fields required" });
    const newMessage = await Contact.create({ name, email, message });
    return res.status(201).json({ success:true, data: newMessage, message: "Message saved" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success:false, message:"Server error" });
  }
};
