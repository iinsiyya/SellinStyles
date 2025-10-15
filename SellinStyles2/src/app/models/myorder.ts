// src/app/models/myorder.ts


export class Myorder {
  constructor(
    public orderId: number,
    public userId: number,
    public totalAmount: number,
    public orderDate: string, // or Date
    public status: string      // e.g., 'pending', 'completed'
  ) { }
}
