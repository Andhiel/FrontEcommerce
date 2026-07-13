export type ReceiptItem = {
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

export type Receipt = {
    receiptId: number;
    userId: number;
    userEmail: string;
    total: number;
    amountOfItems: number;
    createdAt: string;
    items: ReceiptItem[];
}
