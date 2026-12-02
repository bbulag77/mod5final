


function closeWindow() {
    window.close();
}

function handleReset() {
    const yearInput = document.getElementById("input__year");
    const titleInput = document.getElementById("input__title");
    const imdbidInput = document.getElementById("input__imdbid");

    yearInput.value = null;
    titleInput.value = "";
    imdbidInput.value = ""
    const userListEl=document.getElementById(".scrnarea1");
    userListEl.innerHTML = initScrn();
}


function handleSubmit() {
    const yearInput = document.getElementById("input__year");
    const isYearValid = validateYear(yearInput);
    const titleInput = document.getElementById("input__title");
    const isTitleValid = ValidateTitleValue(titleInput);
    const imdbidInput = document.getElementById("input__imdbid");
    const isimdbValid = validateImdbId(imdbidInput);

    if ((titleInput.value === null || titleInput.value === "")
       && (yearInput.value === null   || yearInput.value === "")
     && (imdbidInput.value === null || imdbidInput.value === ""))
    {
        return alert("Enter title and year or IMDB code. ");
    }

    if ((isTitleValid === false )
       && isimdbValid === false) {
      alert ("Please enter either title and year or IMDB code")
      handleReset();
     return;
    }

    if ((isTitleValid === true)
        && (isYearValid === true)
       && (isimdbValid === false)) 
    {
       omdbTitle (titleInput.value, yearInput.value); 
       return;
    } 

    if ((isTitleValid === false) 
      && (yearInput.value === null || yearInput.value === "")
      && isimdbValid === true)
       {
            omdbCodeSearch (imdbidInput);
      return; 
    } 
      else 
        {return alert("Please enter valid title and year or IMDB code"); }
  }


function ValidateTitleValue(titleInput) {
  if ((titleInput.value === null || titleInput.value === "")) {
    return false;
  } 
    else {return true;}
}  

function validateImdbId (imdbId){
  //let imdbValid = false;
  const imdbText = imdbId.value;
  const tt = imdbText.substring(0,2);
  const numb = imdbText.substring(2,9);

  if (imdbId.value === null) {
    return false; 
  }

  if (!tt === "tt") {
    return false;
  }

  if (!tt === "tt" ) {
    return false;
  }


  if (numb === null || numb === "") {
    return false;
  }

  if (tt === "tt" && isNumeric(numb)=== true) {
    return true;
  } 
    else 
      {return false;
        alert
      ("IMDB code must be in the format tt1234567. Code entered is " + imdbId.value);
    }
}

function isNumeric(str) {
  return typeof str === "string" &&
         /^[-+]?([0-9]+\.?[0-9]*|[0-9]*\.?[0-9]+)([eE][-+]?[0-9]+)?$/.test(str);
}



function validateYear(yy) {

    if (yy.value === null || yy.value === "") {
       
        return true;
    }

    if ( yy.value === undefined)
        {
            alert("Year must be 4 digits long");
            return false;
        }
        

    if ((!isNaN(yy.value)) && (yy.value.length === 4)) {
            return true;
       }
     else {
        alert("Year must be a valid 4-digit numberB");
        return false;}
     

    const currentYear = new Date().getFullYear();
    
    if (yy.value <= currentYear && yy.value > 1913) {  
        return true;
    }
      
  }  



  async function omdbCodeSearch (momdbid) {
  
    const website = `https://www.omdbapi.com/?i=${momdbid.value}&apikey=6fb74029`
    const omdb=await fetch(website);
    const omdbData=await omdb.json();

    const {Title, Year, Rated, Released, Runtime, Genre, Director, Writer, Actors, Plot, Language, Country, Awards, Poster, Ratings, Metascore, imdbRating, imdbVotes, imdbID, Type, DVD, BoxOffice, Production, Website, Response} = omdbData;
    const userListEl=document.querySelector(".scrnarea");
    if (Response === "False") {
      alert("Movie not found. Please check the entered IMDB code try again.");
      handleReset();
      return;
    }
     
    userListEl.innerHTML = await userHTML(omdbData);

  }
    
async function omdbTitle(mtitle, myear) {
  
    const website = `https://www.omdbapi.com/?t=${mtitle}
    &plot=full&y=${myear}&apikey=6fb74029`;
    const omdb=await fetch(website);
    const omdbData=await omdb.json();

    const {Title, Year, Rated, Released, Runtime, Genre, Director, Writer, Actors, Plot, Language, Country, Awards, Poster, Ratings, Metascore, imdbRating, imdbVotes, imdbID, Type, DVD, BoxOffice, Production, Website, Response} = omdbData;
    const userListEl=document.querySelector(".scrnarea");

    if (Response === "False") {
      alert("Movie not found. Please check the title and year and try again.");
      handleReset();
      return;
    }

    //userListEl.innerHTML = await userHTML(omdbData).join(""); 
    userListEl.innerHTML = await userHTML(omdbData);
}


function userHTML(user) {
    return `<div class="scrnarea">
              <div class="info">
                <div class="infoa">
                  <div class="image">
                    <img src="${user.Poster}" alt=" ">
                  </div>
                </div>
                <div class="infob">
                  <div class="infob__title">
                    ${user.Title}
                  </div>
                  <div class="infob__cast">
                    Cast: ${user.Actors}
                  </div>
                  <div class="description">
                    <h3>Description: </h3>
                    <p class="description__text">
                      ${user.Plot}
                    </p>
                  </div>
                  <div class="infoa1">
                    <div class="genre">
                      Genre: ${user.Genre}
                    </div>
                    <div class="release__date">
                      Release date: ${user.Released}
                    </div>
                    <div class="infoa1__ratdur">
                      <div class="infoa1__rate">
                        Rating: ${user.Rated}
                      </div>
                      <div class="infoa1__duration">
                        Duration: ${user.Runtime}
                      </div>
                    </div>
                    <div class="infoa1__language">
                      Language: ${user.Language}
                    </div>
                    <div class="infoa1__director">
                      Director: ${user.Director}
                    </div>
                    <div class="infoa1__writer">
                      Writer: ${user.Writer}
                    </div>
                    <div class="imbdtype">
                      <div class="infoa1__imdb">
                        IMDb ID: ${user.imdbID}
                      </div>
                      <div class="infoa1__type">
                        Type: ${user.Type}
                      </div>
                    </div>
                  </div>
                </div>   
              </div>      
            </div>`
}

function initScrn() {
  return `<div class="scrnarea1">
            <div class="blnkscxrn dspscxrn">
              <div class="image">
                <img class="logopic" src="assets/fesscrn.jpg" alt=""> 
              </div>
    </div>`
}


function hideScrn() {
  return `<div class="scrnarea1 blnkscxrn">
            <div class="blnkscxrn">
              <div class="image">
                <img class="logopic" src="assets/fesscrn.jpg" alt=""> 
              </div>
    </div>`
}



