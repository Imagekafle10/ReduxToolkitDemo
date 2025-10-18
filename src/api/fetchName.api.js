import Chance from "chance";

const chance = new Chance();

export const fetchName = () => {
  const name = chance.name({ middle: true });
  return name;
};

fetchName();
