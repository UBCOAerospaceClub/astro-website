// The pizza tracker (the hidden page at /pizza). Miss a deadline, buy the team pizza.
//
// How many pizzas each Rocketry subteam owes. Change a number and commit:
// up when a team misses a deadline, down when they bring the pizza.
// The page sorts the teams itself, most pizzas first.
//
// The names must match the subteams in src/subteams/rocketry/. A misspelled name stops
// the update, and the message lists the right names.
export const pizzas: Record<string, number> = {
    "Aerostructures": 0,
    "Fluid Systems": 0,
    "Engine Dynamics": 0,
    "Thermobaric Systems": 0,
    "Operations": 0,
    "Avionics": 0,
    "Recovery": 0,
};
