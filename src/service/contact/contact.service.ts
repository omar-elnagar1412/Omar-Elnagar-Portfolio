import type { ContactForm } from "@/types";
import api from "../api";
export const sendContactMessageRequest = async (data: ContactForm) => {
    try {
        const response = await api.post("/contact", data)
        return response.data
    }
    catch (error) {
        console.error(error, "contact error")
        return null;
    }
}