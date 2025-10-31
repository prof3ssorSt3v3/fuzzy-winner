// Collection of utility functions that we can import in projects
export const log = console.log;
export const info = console.info;
export const warn = console.warn;
export const err = console.error;

export function yesNo() {
  //randomly return true or false
  return Math.round(Math.random()) === 1 ? true : false;
}
export function randomColour() {
  //return a random 6 digit hex colour
  return `#` + Math.random().toString(16).substring(2, 8);
}
export class SomeCrapError extends Error {
  //a custom error class that we can use as a template later
  constructor(message) {
    super(message);
    //call Error() with the error message
    this.num = Math.floor(Math.random() * 100) + 1;
    //creating a custom property
    this.name = 'SomeCrapError';
    //set the name of our custom Error
  }
}

export function wait(ms = 1000) {
  //Use a Promise and setTimeout to create delays
  return new Promise((ftw) => {
    setTimeout(ftw, ms);
  });
}
// wait().then(theNextFunc); to use this function and wait 1 second
// wait(2000).then(theNextFunc); to use this function and wait 2 seconds
