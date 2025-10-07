export interface Rate {
  id: number;
  name: string;
  amount: number;
  color: string;
  enable: boolean;
}

export const mockRates: Rate[] =
  [
    {
      id: 1,
      name: "Discount",
      amount: 100,
      color: "#00a849",
      enable: true,
    },
    {
      id: 2,
      name: "Regular",
      amount: 200,
      color: "#005cf0",
      enable: true,
    },
    {
      id: 3,
      name: "Subpeak",
      amount: 300,
      color: "#ffa200",
      enable: true,
    },
    {
      id: 4,
      name: "Peak",
      amount: 400,
      color: "#ff5900",
      enable: true,
    },
    {
      id: 5,
      name: "High Peak",
      amount: 500,
      color: "#d6005d",
      enable: true,
    }
  ]
