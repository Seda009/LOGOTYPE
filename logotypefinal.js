let fetchUrl = "https://cloud.codesupply.co/endpoint/react/data.json";

let menu = document.querySelector(".menu");
let searchDiv = document.querySelector(".searchDiv");
let search = document.querySelector(".search");
let activePopup = null;
let hidden = document.createElement("div");
hidden.setAttribute("class", "creation");
let input = document.createElement("input");
let submitButton = document.createElement("button");
let submitSpan = document.createElement("span");
submitSpan.innerHTML = "Submit";
let value = "";
input.setAttribute("class", "input");
submitButton.setAttribute("class", "submit");
searchDiv.appendChild(hidden);
hidden.appendChild(input);
hidden.appendChild(submitButton);
submitButton.appendChild(submitSpan);
hidden.style.display = "none";
let loadingDiv = document.querySelector(".loadingDiv");
let cardDiv = document.createElement("div");
cardDiv.style.display = "none";
let postsDiv = document.createElement("div");
document.body.appendChild(cardDiv);

let posts = [];

function onclick() {
  search.style.display = "none";
  hidden.style.display = "flex";
}
search.addEventListener("click", onclick);

let newData = fetch(fetchUrl)
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    posts = res;
    displayUser(posts);
  })
  .catch((error) => {
    throw new Error(error);
  });

document.body.appendChild(postsDiv);

function generateUser(user) {
  let card = document.createElement("div");
  postsDiv.appendChild(cardDiv);
  card.setAttribute("class", "card");
  cardDiv.setAttribute("class", "cardDiv");
  postsDiv.setAttribute("class", "postsDiv");

  let title = document.createElement("p");
  let tags = document.createElement("p");
  let autor = document.createElement("span");
  let date = document.createElement("span");
  let views = document.createElement("span");
  let div2 = document.createElement("div");
  let imgDiv = document.createElement("img");
  let text = document.createElement("p");
  let img = user.img;

  imgDiv.setAttribute("src", img);
  imgDiv.setAttribute("class", "cardImg");
  date.setAttribute("class", "date");
  text.setAttribute("class", "text");
  autor.setAttribute("class", "autor");
  views.setAttribute("class", "views");
  div2.setAttribute("class", "div2");
  title.setAttribute("class", "title");
  tags.setAttribute("class", "tags");

  card.appendChild(imgDiv);
  card.appendChild(tags);
  card.appendChild(title);
  card.appendChild(div2);
  div2.appendChild(autor);
  div2.appendChild(date);
  div2.appendChild(views);
  card.appendChild(text);
  cardDiv.appendChild(card);

  tags.innerHTML = user.tags;
  title.innerHTML = user.title;
  autor.innerHTML = user.autor;
  date.innerHTML = user.date;
  views.innerHTML = user.views;
  text.innerHTML = user.text;

  return card;
}

function displayUser(elem) {
  cardDiv.innerHTML = "";

  elem.forEach((user) => {
    let container = document.createElement("div");
    container.setAttribute("class", "container");
    cardDiv.appendChild(container);
    let card1 = generateUser(user);
    let footer = document.createElement("div");
    footer.setAttribute("class", "footer");
    container.appendChild(card1);
    container.appendChild(footer);
    let likeDiv = document.createElement("div");
    likeDiv.setAttribute("class", "likeDiv");
    footer.appendChild(likeDiv);
    let likeBut = document.createElement("i");
    let commentBut = document.querySelector("i");
    likeBut.setAttribute("class", "fa fa-heart");
    commentBut.setAttribute("class", "fa fa-comment");
    likeBut.setAttribute("id", "likeBut");
    commentBut.setAttribute("id", "commentBut");
    likeDiv.appendChild(likeBut);
    likeDiv.appendChild(commentBut);

    function appearDiv(event) {
      event.stopPropagation();
      let appearNewDiv = document.createElement("div");
      appearNewDiv.setAttribute("class", "appearNewDiv");
      appearNewDiv.innerHTML = `
      <div class='popupDiv'>
        <img src="${user.img}" class="img">
        <p class="tags">${user.tags}</p>
        <p class="title">${user.title}</p>
        <div class='appearPart'>
        <p class="autor">${user.autor}</p>
        <p class="date">${user.date}</p>
        <p class="views">${user.views}</p>
        </div>
        <p class="text">${user.text}</p>
      </div>
    `;

      document.body.appendChild(appearNewDiv);

      if (activePopup) {
        activePopup.remove();
      }
      appearNewDiv.classList.add("active");
      activePopup = appearNewDiv;
      cardDiv.style.opacity = "0.5";
    }

    card1.addEventListener("click", appearDiv);

    function like() {
      likeBut.classList.toggle("active");
    }

    likeBut.addEventListener("click", like);

    function commentWrite() {
      let commentPopup = document.createElement("div");
      commentPopup.setAttribute("class", "commentPopup");
      document.body.appendChild(commentPopup);
      cardDiv.style.opacity = 0.5;
      let xButton = document.createElement("span");
      xButton.innerHTML = "x";
      commentPopup.appendChild(xButton);
      xButton.setAttribute("class", "xButton");

      function xRemove() {
        commentPopup.remove();
        cardDiv.style.opacity = 1;
      }
      xButton.addEventListener("click", xRemove);

      let commentPart = document.createElement("div");
      commentPart.setAttribute("class", "commentPart");
      let comImgDiv = document.createElement("div");
      let comPlace = document.createElement("div");
      comPlace.setAttribute("class", "comPlace");
      let girlImg = document.createElement("img");
      girlImg.setAttribute(
        "src",
        "https://i.pinimg.com/736x/e2/09/78/e209789a8c6df4b0ff7bfe735f2baf45.jpg"
      );
      girlImg.setAttribute("class", "girlImg");
      let userName = document.createElement("span");
      let userComment = document.createElement("p");
      userName.innerHTML = "Maria Smith";
      userName.style.fontWeight = 700;
      userComment.innerHTML = "You are the definition of style >3";
      commentPart.appendChild(comImgDiv);
      comPlace.appendChild(userName);
      comPlace.appendChild(userComment);
      commentPart.appendChild(comPlace);
      comImgDiv.appendChild(girlImg);
      commentPopup.appendChild(commentPart);

      let inputPart = document.createElement("div");
      inputPart.setAttribute("class", "inputPart");
      let comInput = document.createElement("input");

      function updateValue(e) {
        let value = "";
        value = e.target.value;
        comInput.value = "";

        let commentPart = document.createElement("div");
        commentPart.setAttribute("class", "commentPart");
        let comImgDiv = document.createElement("div");
        let comPlace = document.createElement("div");
        comPlace.setAttribute("class", "comPlace");
        let girlImg = document.createElement("img");
        girlImg.setAttribute(
          "src",
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAoHCBYWFRgVFRYZGBgYGhgZGBwZHBoYHBgYHBgZGRgYGBgcIS4lHB4rIRgYJjgmKy8xNTU1GiQ7QDs0Py40NTEBDAwMEA8QHhISHjQkJCQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQxNDQ0NDQ0MTQ0NDQ0NDQ0NDQ0NDQ0NP/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAAAwQFBgcCAQj/xAA+EAACAQIDBQUFBQcEAwEAAAABAgADEQQhMQUGEkFRImFxgZETMqHB8AdCUnKxI2KCkqLR4RQVM/EkY7LS/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAIBEAAwEAAgMBAQEBAAAAAAAAAAECESExAxJBUTIiBP/aAAwDAQACEQMRAD8A2aEIQAIQhAAhCEACE8JlB3l+07DYcmnQ/wDJqDI8BtTU/vVM7+Cg9CRAC/SB2rvdhMPcPVDMPuU+21+htkp/MRMb2lvpisSf2tThQ/cTsJboRe7fxExulYWi0WmlV/tF4v8AioWHI1Gz/kX/APUhNob74pvdqKg6Iq/qwJ+Mo9TF20iZr31MNFpN43eDEve+JreVR1HopAkIdp1eLOtUPi7n9TG7AnSNqlFomxFpwO1mA/5Hv+dv7znG7y4hPcxFZT3VHt6E2lYoVCMjOq5vE6BFhwf2j7RQ/wDOHH4aiIw9VCt8Zadlfa8+QxGHU9WpMV9Ee/8A9TKnyhTzgmw5PorZW/WCr2Aqimx+7V7GfTiPZJ7gZZgb6T5hw65ZywbA21icNb2FRgv4D2kP8ByHiLHvj9v0aZv89lK2Rv3Tay4lfYsfvjOmfE6r53HfLjTqBgCpBBFwQbgg6EEaiNPShSEIRgEIQgAQhCABCEIAEIQgAQhCABIjb+36OEp+0rtb8KjN3PRF58s8gL5kRjvZvXTwa8OT1mF0S+g/E55L8Ty5kY5tXG1MQzVKrFmbmdAOSqPuqOkBCe+2/eJxhKX9lQJypqT2h/7W+/8AlyXuNrypUDlFtopnEKWUQtFfa2MeJiiRI9qZJvFUy8JIaOGeOsChd1VQWJIFhHOxNjPiLlVyUrc6ZZ8WXlLTSShhlCLZnFuI6XY5nPoL2lAp0j8JsFzmV4VtmSb8Odrg621jp9hDK1zYi5I18I5fbDuQqggXzsM2PI2juhi3JF0KqLACx8yT1P8AfzSwtRhBtsBbm7WOttbX7x9ZzyrsJLBUZieZIsp8NLDvlirVTwlmBHERkLHIDLkdOttc7aAtfahgFCHh8Dn/ABEn6PnDJYepTMdsCqtybZ5KAeInqSVyA85HUMM17WJPQZzQHdBYcV36LnYEd1+uuWXOR2OCtdchfJgoFr2y019YszolyVhRLTsl0sDIN8KVNiD9eEkMMeEW0mXl6J1oktp1FK2Gphuvt3EYRrI3FTJu1NiSp6lfwN3jzBjZGBidcAaSFTlJCdNvk2rYe3KWJS6GzAdpT7y/3HePhpJaYBhce9JldGKspuCNR9dJqG6G+SYq1JyFrgaaLUA1K9/UeYuL23m94ZSZcIQhNCghCEACEIQAIQhAAlZ3x3nXB07CzVnB4FOgHOo37o+Jy6kPt5duU8HQavUzt2UXm7m/Co9CSeQBPKYXtHaT16jVqjcTMbnoByVRyUDICAmc4/EtUZqjsWZjdmOpP1lblPKJuI2qGd4apEwIzatHnIxHlqx9AMt5WKtOzRMTQ4pEc5O7Aw1MtZxxA5FDaxHJgTnfPl3yuI9pet2tiB6a1XbhDk8KqNbZ5XGXPTviCVyTNPCuiFKSEKb3ZgACpvYAfe56esltiblo3bq8TE9Ta+fQST2JguM3I7CG3LMjL0yloRY+zeZGWG2JSTRF9Ln1jg7Lpn7ojsGeh4Yh8kbU2Oh5DS2YkRj921fTLKwloZom0GNGcYrctrsVe98yDnxeJ1kJiNmPQuGUhO69h3g8+et5rzoIzxGGRwVYAgxDcoyKsVYW0a3NbeF7jSNsXh2RQ1xbnnpLZvBsZ6N3pkhScjqFPQj8Jlex73QcagE5Gw1PUQaT7Makg02hnYTupijGpwfC1+V8o4VJlTTZg3rPVckRIs6sGUlSCCCCQQQbggjQxRqljOKtS4ky+RN8mx7g74DFL7GsQMQg8BVUffUciOY8xlkLrPmClXemy1EYo6EMjDVWGh/xz0m+bl7yLjcOHyWotlqp+FrZMv7rajzGoM3mvhomWSEISyghCEACeEz2U77Rdseyw/sUNnrXU9RTHvnzuF8z0gBl/wBoe32xmJupPsaV0pDkc+3U8WsLdwHfIrDJlnCsgvH2Hp3EQhpwXnS4e0XanYz1njA5qDsysY4dqWWq/Zlax/vSaQkcYJOJwtrliAPMzZdi4Ykoi27ICqBoq8z3Z8u4TKd2sOGrBm9xO23fbQetvjNg3Tq8RLHK/da31lEjSZLdSphAFGg+JipbOJO+k9MNN0uBbigGiam074rw0MANOHedmclYDQjVq5RsXjissZ1IhndRVcFWFwwsQZQt6NnBA4Oqi6t1U5Akc7aHyl0etYjwlb3vr9gONRr4cxb1jT0yuTOcRlbP+3jF8IoIvOnoBlvoLm3cNbRJF4MphTSeI5ViYniFznPBacuc7zmpWytKSB4xytNSJJ7s7XbB11rLcp7tRR99Cc8vxDUd46EyEokx+lK4mVNzWjT3g+h6FZWVXUgqwBUjQgi4I8orM9+zLbnEGwjntIC9LvQntL5Eg/xHpNCnXNKlqLPYQhKAJhu9O1P9TiXqA3S/An5FuFI8c2/impb67R9hg6jA2ZwKa9bvkSO8LxHymMVRYQExjWW5kjhslkY1TtWkrhxdYMEIVWziLKZIpSF5xikAERRGXvlIzaWHGsfh7mJYtDaD6JXYpuxRLFgM7WcjuW/zP6zSN1KpJC5d/cTrrrKJuuAocjIm6/A2v3X+cu25aHjc5EcPLx5HmNZL6NJ/ovS5xvidsU6YzIy1z085H7XxbAFVyvqe7nIfD4QEguxJOigcRt1A5DvNhJ037H1XfTD3sXA8M/0jzA7ap1M0cH66SvbRwNEaoeLu9mxHiFYzjZ1BAQUyHdl6iS2UkXRcVllOKuMsIlRoHgvKtt7FOGKg26fXKGjLMdoDmw9Z2lZW0YTMDhGLXNfhJOha3wJkrhqFZBdagcDnkT8I00Q9LdikscpTd7MQcl5Nf0j/AAu8Dk8Dr4HpIbfU3RGBBFyLjob/ANo12TXRA0Kp4AO839BEKj3McUl7BYDK58udvDON6dBma4mdZ7NnFTxiiUbiIVMLnH1+DIzh6t9JHtXwhCHsbCKU8XbKJV6pAtGeGUu/DKpKlyOdJPAbWbD4iniEzNNwxA+8ujp5qWHnPonDV1dFdDdXUMpGhVgCCPIz5vxWzyouJsH2V7QNTBCkxu1BinfwHtU/IAlR+SV4aXRqnzhd4TyE6CjOPtSxd3oUAcgGqMO89lD8H9ZRMQMpPb+Yrix1TonAg8lBP9TNIB2uIxEYV7UmsMvZkNUcK2ckKWKBGUAHLRtin7OccLpIbauItcCQ0UhGk3bj+tTBEg8MxveWTYOF9tVSmxIUkliOSgFmI77CP4Lt8DbAVCl0+6xz7sjb4zQNw0/Zltbk2/KGYL854mwdn1R2EdCMuLifPLUhiQesebkUwKbEfi4RfKwUdBp/mRqa4NvRy+STxmGNiSL89DK3itlV34ganAjA5A8Lu1iAWYaAZWUcgM5f/Z3EZ4nZavqD6mRn00TXRm+C3YCOHcqQM8uyb8NveAB1seZylh2TgBe4YMb5EXzA/EdCe8ScXd6nfNb/AJiW+BklQwyrko+ukb57Gkl0KYVOxaUfb2CL1b3sL/KXwZLaQOIwwJYMNST84NcCRRqmDqqpZDwHisFUKzEZ3YsQRyGVpH/6rE5mqnGFC27PC+evCygXtlnbnLvU2Q2bU2KnwuD4j+0QXZ9a9iVt1AINu68e8YDnXulbwNM1BxWuRztn/EOTTrepP2SA2vc/Af8AUuOG2aB2iuf6yu750xamCLgsRbyv8jCeyL6KdhqgFLhJ1JPy+UWoYhQJJYrdlUpXGIVqnDxBLWLWF2F7668pWkaZVOts5fJNJ8rB3ia3FG6vY5zkvEKzwmRJLMHlaopWJ7PUB7iR9iTYGXLYO7TunEcor/yhKX8EcT2ltJ77LMaUxb0icqtM2/Mh4l/pLyJ2tgno5HMRHdnEhMZh3vpUVT4OfZt8GMz8OqtF/qa/0b3CeQndpsYFt2txYmu19a1Ujw42t8LRvRWM8TiOJ2bq7H1YmPKDjhjERW1Vzyi+yKJ1MK6AmK06wQRgPMdiAiyp4zE8TZRztLGFtJHUUJMljQ+otpLHuxjVp16bt7vFZvysCpPxlZqDhkjs57iAbj02bAYRUVwwuBb6v6RjupU/ZuByqN8jePtj1PbYVCD2mphGP76dk/p8ZHbGwT0azIwPA44hfkwaxBPPLhmL4eHa2qWlxw7RwWFowR7RrjsbYHONViI9fZi2Nx1sl1itKuqqpZszY/ORWDoE9t/eOg6CRW2dlM5utR0tmOFiLEdLRcvkv1not5xK9RIrEV1d+EML5yo4mtWW1iWsLXyF+88vSRuzqeJLli3vHuAAvrpc+sPZv4HqjRMFUDDPUZemUfLTWQVJyijmRr39Y4XaAIvDcE0P8RYCUnek8ZpKNTUy8lN/1EnK20eV5W678eLRBnwBnPQA9m5+MafJLkZNg+Djdiewrm51JsVA9TKiMPLZvnj+BUpDIv23/ID2R5m58pVKVUmJtLg5/wDpv2aX4c1aNhIyq5vJHE1DGDrKWGMoUwZ7S36zU9gbSVUAPICZOpkrhtpuotM/LO9HX4PJEb7Fq3z2srLYaykVcYyjiXVe0PEZj9J3tGqXzMaPmh8DCJ9UYealVaj6b/3RITNP91PUzyb6Io1SjZmHRmHoTPVq2Fo52x2cTiE/DWrL6VGEjaqkRlNHL1s4hXr3jevUiCuSYmxJDlKPMzrDp2o6p4ZuG9ozW6tGB3j0i2zntO3TjE8oU+HWAGi7h7YVGak5sr2KX0D6W8x+kueMbtKb31sL+ExfD1rS2bubQc1QGcsCpAub6Z8/AyaneTWL49WXwPI+ubuSc+AC19OI6HysfhHSte0QxGE4ic7cVrkd1/7zFm8sb4faS8R4mUWyJMVrbbw4BvU9BpIzFbo0uMOj1FJuSrOzI507QJ19JMUNnKgzpKRZRlY5Lcy5T+D1JdaRhxWHJzqW7mUg+WUPbJfsMD529JK10w7kmpQbSwunmfdJ7pA4rYlMrenTdcnI1XMnK95WUJUn2mK1dpBdbjTUZThXPGpU5PkR32vceOchcFus7PetWYIPdpqdTfV3FjbuEs9DBqpFvdQE59SCAL+vpM6TDfwj8TR7XFfQRbAUkVHd8uLNmvnwrkF8Mv1nFesLOesqA2kzllZuwCeEcrXyv1k+3qtMrtT2Mt4aprVmc5A5KOijJR8/ONKa8K5xxtDEgmwjStXuLTNOqOKm3XI3rODGzvPK5tEka83mc7NEd0zcxao1hOES0SruSY2tE1yOTTJF43qtZTfoYtTr5WjLEcTXUC5OQHUnICTKf0fqjT/9uMJpf+xL3fGE2wZkG++F4NpVwRk7K694ZFJP83F6SJx6DgPhLr9reA4cRh64GTo1Nj3o3Et+8io38sp+Lp3TyjwbKyouZJYDZwLAmRD3ViO+TOysSYLBck3iQqJK5XsTeONpYstlIpnMGwRI4B87GSrYYWvILAvY3k37UlcpSAQFPOSWDqFGVhqpBEi0DXkmim0WDNEo4jrqMo+pVCR4ZiRGJ7PC46AH5GPsDVE5mdZIlgwIbOR2Jd6ealrfXIyWRAZw+F6ylpekA+3HGRHwtGtfaFRzbiv4ZAScr4BDqsRpbOUHJbfXONuv0FQjhqZRe86kxLH4rhXgX3m16+PpHmOYIpPSVLG43hu51OnhJZDYjvBj/ZoVXW1vAnK5lM9tZcpacdhGfCux95nVvIEZf1GQ9PYx4b3g8+nN5JdPgjMCbtmYvjgF0iFeiUa4jStWLGxgp51GTnnk6rG4iCZGesDOAZfwrFg7L5Tgr1nVEDUxxUtaZ7hJxhKZY8IFydJaNi7rM2Iw9xl7WmW/Krhm+AMbbsU0B4mtf5TUd2GR644c+BCxPeeyP1PpI9m7SRrPj2XTLnCE9nWSVL7SNm+2wTsBdqJFZfBbh/6Gc+QmSLXBW0+hKiBgVIuCCCDoQciDPnTeHZj4bE1MOb2RjwH8SHtIb8zwkX77wAYYzCBsxPcLRKiLUCecfhBaPsRW8c9miKZx5j8PdovhsCLRBohTUCOqdciLnBRZcKOcBaFKsOceUcStrRqKYGgnIW0ehpp1RLoOd1HxEjqNZkNuXKSOAbioo3VE/wDkRjiqdm7pgdpJUNqd8cf7uANZUsVcRg2KYaNDcJSL0dprmSY2xG2VHP0lJqY1ranXrGNfFP1j0HpYNr7Z4zw37I17+6RGHU1H4m90afKNKFEtrLJgMKFGcTEkKY4cOGfupu3z+Ur1HaY4LS3ez4wynQgg+YI+cybGK9B2puCGQ2Pf0I7jrE59kKn6vSVxT8RJkNiMmnaYy4nBHEZSnDKmme8YIiDnOPEw8Sr0bRoPXgEfKe0bkzhMhOqdWxi9TNzg8Ws6ZqbTY/slwr/6VsQ/vVnPD+RLoP6vaeVpkOCptXqJRTN6jqi+LG1z3DU9wM+kdm4JKFJKKCyU1VF8FAAv35RxK7CWx1PZ5PZqUEo/2h7DWoq4gL2qY4X70JyP8JJ/mPSXiJVqSspVgCrAhgdCCLEGAHzri3VTaKYR+KK76bCfDYhqZuV96mx+8hOXmND3jvEZ7GaC7EL4nCXN56lEqJIVRBADGAxBPOekR3Uw8bCkxNlF5DTA8FK88XDMTYAm5sLAnPoANT3R+lHhsCbki56Ad3Uy47lYNSr1iM+LgT90AAtbvJNvKU5anWEr2rEL7JpMlJEcEFUUEHUWAizYW+XmIviffY98URpgdrXBX8fguXrIOtgbS6YlPrukdUwgOfODQsKjXwlogmDLHSWevgr6woYW3L674CwZYDZwXM55SRRLRQpb6+U7ppz9P8wKUnaJaRO92y8O9MVKijjFlU6Fv3T1Fr+ElMTVVBxMbKMyTyA1Mou2drmvU4jki5Ivd1PUzXxTrMvNSmcIDHbBdTxUruh5c18eo74jSosps4I+usseHqHU+XdFKiIwHEAb5E/pl1m9eJPo5FWdkAx4Y2q1QZK47ZxXQ3BjJMEBrOepcvGae29DFxEVEfYpAJ3sLZNTFYhMPS95zm1rhVGbO3cB6mw5xInTQvsZ3e4nfGuOyl6dG/NyP2jjwB4Qf3mHKbFGWydnph6KUKYslNQq9TbUk8yTck8yTHstLCghCEYHsIQgBXd8t3VxuHKCwqJdqTHk1s1Y/ha1j5HlMUwWEdGZXUoykqynVWGRBn0bKzvNu8tb9qg/aAZ2++o0H5hyPl0sCZlzrlOsPTJ0EfPRW+Y8jkcuRHKeVHCjQAdBNp8bfZDoSNMAXY5RNanFyso5RHEOWPUfWkXppZdMv1milLohtsbVLl2PQKP1/wAS87jt/wCOw6VH+Uo2rt4jLy0l13GH7Fx/7G/QTHzfydHg/pkriEzvEQTH2JpxoiZZzkO1CXtxoYhUcAeMMSh5RmeInPlDQw91OkUZbC0XoUDa/wCs4rCAYNwmd4qo65DUnSeIpJyEqm8u2uK9GmbqMnYfeN7cK/ujmefhq5l08RN0pWsZbxbY9s/AhtTUkX/Gw+94a29ZEUUvmchz/wAQSnfy1jgi31rO2JxYjz7p09YoluefS/8Aidgkm19CP08IigvnoNNBHSDp/wB35TQgcButjyzz8o2xmzg4uhCt8POOUGXXW+nnO0fn077W+rROVSxhpUMZhHRuF1PEcltnxE5ALbUnprNu+zfdH/RUTUqD/wAisAX5+zXVaQPxYjU9QBPNzt2bcOIxCDiB4qSEe50dgdG6Dlrrpd5zOUnwayvrPYQhEUEIQgAQhCABCEIAVbeXdsVb1KQAqfeGgfz5N38+fUZniuIMyuCpU2IORB53m6SB3i3apYoXPYqAWDqMyPwsPvD4jlNYvOGRU70ZNSXiOuQ1ixqg96jIR1tvZj4QFai2vkri5VufZa3w1kVTPYHXX1zm2/hnh1UqAPzzA+BN/haW7cHFC9Smcjk48LcJ/RfWU3EnK99PUjnl8fKOtjbRNGqlQXyNmGWanUeGfwmdz7Thp469aTNaK3yjatSteOKFQMoZSCCAQe4zmtnOJnoIiVXMi06TDC5NovToDiJM9qNbziD6IVEyyiVPC55x+tMW4ibDU3yt4yi7z7zcfFSoGyaM+hfkQvRPifDWpl08Qr8kytYnvPvAO1Rw57OYdx97kVQ9OrenU1Sml9ch9eU6RL56fWdoqq25WsNP8mdkwpWI4bt29Z6DlkBl/wBec5qJY/XpadEZ/HkT5Qtnz9LSzI7VMr2Pp9ZRZNM9Cf0je/1z5yR2bsyrWbgooWbInkFB0ZycgNf8w0BNAdAL8VrA2JvysJoG6m6PARXxAu2RRD93ozj8XReXjpJbtbpphwHc+0ra8R91T+4Dz5cRz8NJZ5lfk3hGkz9Z7CEJkWEIQgAQhCABCEIAEIQgAQhCADfF4ZKilKiq6tkVYAg+RlI2zuEM2wx8KbnLwVv7+sv0I1TXQmkzCsdg6lJitamyNoA2QI0yOhGfImRp7J4Rpyv0+sp9A4rCpUUpURXU6qwDA+RlU2r9n2HqXNItRblbtr5oxvbuBE1XkX0n1KzulvAUtQqHInsHp+6eg6S7aiUfGfZ/ikzQpU71bha3g9h/UZIbF2jiaBFLFUKoQZLUKswXlZmAII773mVwnzJv4/LnFFnKAg/GR2PxCUhx1GAW3Z5knoq6kyD2tviqlloL3F3yH8Kc8+tvCVPF4h6jcbuXY5E3uRfS3IDuFop8LfY786XXJJbe3hev2FulL8OpYjO7nnboMvGQIXmfTn3XAMXsPMW8Bz5jPn08IjUIvnme/wDtOiZUrEctU6esDn0y5ZjTlaep1t4fOPMNsmvUI4KFRgeao1v5gLD1k9s7cbGNbjVKY/fYHLuVATfxIjdJCxlXfMZ38s/lFMJhmqNwojO50VLk2v0tppnlNK2d9ntFbGs7VT+EdhfMA3PqJa8DgKdFeGkiovRFC3PU21PeZD8i+FKX9M+2H9nzsQ+KbhXkiHibwZ9F8BfxE0DAYGnRQJSRUUchzPUnUnvOcdwmTpvstJI9hCEQwhCEACEIQAIQhAAhCEACEIQAIQhADyewhAAhCEAPIQhACE3i92Zpj/e82/SEJtBnQ32Z7w8R+k03d/Xz+QhCO+gksUIQmBoEIQgATyewgAQhCABCEIAEIQgAQhCAH//Z  "
        );
        girlImg.setAttribute("class", "girlImg");
        let userName = document.createElement("span");
        let userComment = document.createElement("p");
        userName.innerHTML = "Joe Dassin";
        userName.style.fontWeight = 700;
        userComment.innerHTML = value;
        commentPart.appendChild(comImgDiv);
        comPlace.appendChild(userName);
        comPlace.appendChild(userComment);
        commentPart.appendChild(comPlace);
        comImgDiv.appendChild(girlImg);
        commentPopup.appendChild(commentPart);
      }

      comInput.addEventListener("change", updateValue);

      inputPart.appendChild(comInput);
      comInput.setAttribute("class", "comInput");
      let commentSend = document.createElement("i");
      commentSend.setAttribute("class", "	fa fa-send-o");
      inputPart.appendChild(commentSend);
      commentPopup.appendChild(inputPart);
    }

    commentBut.addEventListener("click", commentWrite);
  });
}

function filterUser() {
  let searchText = input.value.toLowerCase();
  let filtered = posts.filter((card) =>
    card.title.toLowerCase().includes(searchText)
  );
  displayUser(filtered);
}

input.addEventListener("input", filterUser);

window.onscroll = function () {
  if (window.pageYOffset > 200) {
    menu.style.opacity = "0";
  } else {
    menu.style.opacity = "1";
  }
};

document.addEventListener("click", (event) => {
  if (activePopup && !activePopup.contains(event.target)) {
    activePopup.remove();
    activePopup = null;
    cardDiv.style.opacity = 1;
  }
});

setTimeout(() => {
  cardDiv.style.display = "flex";
  loadingDiv.style.display = "none";
}, 3000);
