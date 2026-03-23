const WHATSAPP_NUMBER = "9655756926";

export const getWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const getOrderLink = (itemName: string) =>
  getWhatsAppLink(`Hi, I want to order ${itemName}`);

export const getOrderLinkAr = (itemName: string) =>
  getWhatsAppLink(`مرحبا، أريد طلب ${itemName}`);
