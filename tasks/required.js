/* task-00 */
export const helloWorld = () => {
  const message = "Hello, World!";
  console.log(message);
  return message;
};

/* task-01 */
export const getString = (str) => str;

/* task-02 */
export const getLength = (arr) => arr.length;
export const getFirst = (arr) => arr[0];
export const getLast = (arr) => arr[arr.length - 1];
export const pushElement = (arr, elem) => {
  arr.push(elem);
  return arr;
};
export const popElement = (arr) => arr.pop();

/* task-03 */
export const getAnimalDescription = (obj) => {
  const { animal, legs, color } = obj;
  return `The ${color} ${animal} has ${legs} legs`;
};

/* task-04 */
export const getObjKeys = (obj) => Object.keys(obj);
export const getObjValues = (obj) => Object.values(obj);

/* task-05 */
export const patchObj = (obj, updates) => ({ ...obj, ...updates });

/* task-06 */
export const deleteItem = (arr, item) => arr.filter((element) => element !== item);

/* task-07 */
export const multiplyByTwo = (arr) => arr.map((number) => number * 2);

/* task-08 */
export const getAssessments = (arr) => arr.reduce((result, completedTasks) => {
  let grade;
  if (completedTasks === 10) grade = 5;
  else if (completedTasks >= 8) grade = 4;
  else if (completedTasks >= 5) grade = 3;
  else grade = 2;

  result[grade] = (result[grade] ?? 0) + 1;
  return result;
}, {});

/* task-09 */
export const hasBoolean = (arr) => arr.some((value) => typeof value === "boolean");
export const isStringArray = (arr) => arr.length > 0 && arr.every((value) => typeof value === "string");

/* task-10 */
export const return2007 = (str) => str
  .split("")
  .reduce((result, char, index) => {
    const replaced = char === "В" ? "Ф" : char === "в" ? "ф" : char;
    return result + (index % 2 === 0 ? replaced.toUpperCase() : replaced.toLowerCase());
  }, "")
  .concat(":*");
