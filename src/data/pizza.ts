// The pizza tracker (the hidden page at /pizza). Miss a deadline, buy the team pizza.
//
// To log a pizza debt, add a line to the list below:
//     { name: "Alex", reason: "Avionics bay CAD", date: "2026-12-08" },
// When they bring the pizza, add the day it was paid:
//     { name: "Alex", reason: "Avionics bay CAD", date: "2026-12-08", paid: "2026-12-12" },
// For more than one pizza, add  pizzas: 2  (one is assumed).
// Dates are year-month-day. Use the same spelling of a name every time so their pizzas add up.
export const pizzaLog: { name: string; reason: string; date: string; pizzas?: number; paid?: string }[] = [
];
