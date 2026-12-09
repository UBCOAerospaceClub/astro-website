// The pizza tracker (the hidden page at /pizza). Miss a deadline, buy the team pizza.
// Pizza is owed by Rocketry subteams. The team names are the "name" in each file in
// src/subteams/rocketry/ (Aerostructures, Fluid Systems, Engine Dynamics, Thermobaric Systems,
// Operations, Avionics, Recovery). A misspelled team name stops the build, so typos get caught.
//
// One line per missed deadline:
//     { team: "Avionics", reason: "Flight computer firmware" },
// When the team brings the pizza, add  paid: true  and it stops counting:
//     { team: "Avionics", reason: "Flight computer firmware", paid: true },
export const pizzaLog: { team: string; reason?: string; paid?: boolean }[] = [
];
