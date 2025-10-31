import { log, err, yesNo, SomeCrapError, wait } from './utils.js';

(function init() {
  //when the page loads run this IIFE

  let url = 'https://dog.ceo/api/breeds/image/random';
  fetch(url)
    .then((response) => {
      //at this point the Response has the headers only
      if (!response.ok) throw new Error('Bad request. :(');
      return response.json();
      //response.json() waits for the file
      //and converts the json to JS objects/arrays
    })
    .then((data) => {
      //data is the actual data from the json file
      log(data.message);
      log(data.status);
      let img = document.createElement('img');
      img.src = data.message;
      img.alt = data.status;
      document.querySelector('main').append(img);
    })
    .catch((err) => {
      //bad request or no network connection, fetch failed
    });

  // doAPromise();
  wait(600).then(myNextFunc).then(wait).then(doAPromise);
  //second then() calls wait with the default 1000ms
})();

async function myNextFunc() {
  //this runs ~600 milliseconds after DOMContentLoaded
  try {
    let result = await new Promise((ftw, wtf) => {
      // ftw(42); //will be passed into 'result'
      wtf(0);
    });
    //throw an error if result is an error instead of 42
  } catch (err) {
    //catch the throw error
  }
  log('running after result has a value');
}

function doAPromise() {
  new Promise((ftw, wtf) => {
    setTimeout(() => {
      if (yesNo()) {
        ftw(42); //this will be called to resolve the Promise after 1 sec
      } else {
        wtf(41); //this will reject the promise after 1 second.
      }
    }, 1000);
  })
    .then((num) => {
      log(num); //when the microtask is added to the event loop
      //then() will call this function. The 42 is coming from ftw(42)
      document.querySelector('main').innerText = num;
      throw new SomeCrapError('sum bad crap happened yo');
      return num * 2;
    })
    .then((dbl) => {
      //called with the return value from the first then()
      document.querySelector('main').innerText += ` ${dbl}`;
    })
    // .then(callTheDataBase)
    // .then(parseTheData)
    // .then(talkToAnAPI)
    // .then(outputTheResults)
    .catch((val) => {
      //Use our custom Error
      if (val instanceof SomeCrapError) {
        err(val.message);
        err(val.num);
        err(val.name);
      } else {
        err(val); //called because wtf(41) was added to microtask queue
      }
    });
}
