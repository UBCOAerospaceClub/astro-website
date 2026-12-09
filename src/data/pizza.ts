// The pizza tracker (the hidden page at /pizza). Miss a deadline, buy the team pizza.
//
// One line per missed deadline:
//     { name: "Alex", reason: "Avionics bay CAD" },
// When they bring the pizza, add  paid: true  and they drop off the board:
//     { name: "Alex", reason: "Avionics bay CAD", paid: true },
// Spell a name the same way every time so their pizzas add up.
export const pizzaLog: { name: string; reason?: string; paid?: boolean }[] = [
];
