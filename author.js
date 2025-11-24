// import { db } from "./firebase-config.js";
// import { collection, addDoc, getDocs, } from "firebase/firestore";


const api_key = "AIzaSyBxTOs-hpczlP3BHfX1Xl6OOuUqdFUTS-g";
let close = document.getElementById("close");
close.parentElement.style.display="none";

async function search(author){
    console.log("author :", author);
    try{
        let response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=inauthor:${encodeURIComponent(author)}&key=${api_key}&startIndex=0&maxResults=40`,{
            method: 'GET',
            headers:{
                "Content-Type":"application/json",
            }
        })
        if (response.ok){
            if (result){
                result.innerHTML="";
            }
            let books = await response.json();
            let content = books.items;
            console.log("data",content);
            content.forEach(datas => {
                console.log("info :",datas);
                let result = document.getElementById("result");
                let book_result = document.createElement("div");
                let book_contents = document.createElement("div");

                let book_img = document.createElement("img");
                let book_brief = document.createElement('p');
                let book_title = document.createElement("h1"); 
                let book_authors = document.createElement("ul");
                let book_categories = document.createElement("ul");
                let book_pages = document.createElement("p");
                let book_publisher = document.createElement("p");
                let book_published = document.createElement("p");

                let title = datas.volumeInfo.title;
                let image = datas.volumeInfo.imageLinks?.thumbnail;
                let author = datas.volumeInfo.authors;
                let categories = datas.volumeInfo.categories;
                let pagecount = datas.volumeInfo.pageCount;
                let publishedDate = datas.volumeInfo.publishedDate;
                let publisher = datas.volumeInfo.publisher;
                let description = datas.volumeInfo.description;

                if (publishedDate){
                    console.log(publishedDate);
                    book_published.textContent=`published on ${publishedDate}`;
                }else{
                    book_published.textContent="published on : N/A";

                }
                if (publisher){
                    console.log(publisher);
                    book_publisher.textContent=`published by :${publisher}`;
                }else{
                    book_publisher.textContent="published by : N/A";
                }
                if (description){
                    console.log(description);
                    book_brief.textContent=description;
                }else{
                    book_brief.textContent="N/A";
                }
                if (pagecount){
                    console.log(pagecount);
                    book_pages.textContent=`Pages :${pagecount}`;
                }else{
                    book_pages.textContent=`Pages : N/A`;
                }
                let y=0;
                if (categories){
                    console.log(categories)
                    categories.forEach(category => {
                        if (y==0){
                            let book_type = document.createElement('li');
                            book_type.textContent="Categories :";
                            book_categories.append(book_type);
                        }
                        let genre = document.createElement("li");
                        genre.textContent=category;
                        book_categories.append(genre);
                        y=1;
                })}else{
                    let book_type = document.createElement('li');
                    book_type.textContent="Categories :";
                    book_categories.append(book_type);
                    let genre = document.createElement("li");
                    genre.textContent="N/A";
                    book_categories.append(genre);
                }
                let x=0;
                if (author){
                    console.log(author);
                    author.forEach(writer =>{
                        if (x==0){
                            let category = document.createElement("li");
                            category.textContent="Authors :";
                            book_authors.append(category);
                        }
                        let individual_author = document.createElement("li");
                        individual_author.textContent=writer;
                        book_authors.append(individual_author);
                        x=1;
                    })
                }

                if (image) {
                    console.log(`Image: ${image}`);
                    book_img.src=image;
                }else{
                    book_img.src="https://static.metromedi.com/assets/p/Acitrom/noimage.png";
                }
                if (title) {
                    console.log(`Title: ${title}`);
                    book_title.textContent=title;
                }
                book_result.append(book_img);
                book_contents.append(book_title);
                book_contents.append(book_authors);
                book_contents.append(book_categories);

                book_result.append(book_contents);
                book_result.addEventListener('click',()=>{
                    revealContent(datas);
                })
                result.append(book_result);



            });
        }
    }catch(error){
        console.log(error);
    }
}
function revealContent(datas){
    let clickElement = document.getElementById("result-content");
    clickElement.innerHTML="";
    clickElement.parentElement.style.display="block";
    let closeButton = document.getElementById("close");
    closeButton.addEventListener('click',()=>{
        clickElement.parentElement.style.display="none";
    })
    let click_contents = document.createElement("div");
    let click_result = document.createElement("div");
    let click_img = document.createElement("img");
    let click_brief = document.createElement('p');
    let click_title = document.createElement("h1"); 
    let click_authors = document.createElement("ul");
    let click_categories = document.createElement("ul");
    let click_pages = document.createElement("p");
    let click_publisher = document.createElement("p");
    let click_published = document.createElement("p");

    let title = datas.volumeInfo.title;
    let image = datas.volumeInfo.imageLinks?.thumbnail;
    let author = datas.volumeInfo.authors;
    let categories = datas.volumeInfo.categories;
    let pagecount = datas.volumeInfo.pageCount;
    let publishedDate = datas.volumeInfo.publishedDate;
    let publisher = datas.volumeInfo.publisher;
    let description = datas.volumeInfo.description;

    if (publishedDate){
        console.log(publishedDate);
        click_published.textContent=`published on ${publishedDate}`;
    }else{
        click_published.textContent="published on : N/A";

    }
    if (publisher){
        console.log(publisher);
        click_publisher.textContent=`published by :${publisher}`;
    }else{
        click_publisher.textContent="published by : N/A";
    }
    if (description){
        console.log(description);
        click_brief.textContent=description;
    }else{
        click_brief.textContent="N/A";
    }
    if (pagecount){
        console.log(pagecount);
        click_pages.textContent=`Pages :${pagecount}`;
    }else{
        click_pages.textContent=`Pages : N/A`;
    }
    let y=0;
    if (categories){
        console.log(categories)
        categories.forEach(category => {
            if (y==0){
                let click_type = document.createElement('li');
                click_type.textContent="Categories :";
                click_categories.append(click_type);
            }
            let genre = document.createElement("li");
            genre.textContent=category;
            click_categories.append(genre);
            y=1;
    })}else{
        let click_type = document.createElement('li');
        click_type.textContent="Categories :";
        click_categories.append(click_type);
        let genre = document.createElement("li");
        genre.textContent="N/A";
        click_categories.append(genre);
    }
    let x=0;
    if (author){
        console.log(author);
        author.forEach(writer =>{
            if (x==0){
                let category = document.createElement("li");
                category.textContent="Authors :";
                click_authors.append(category);
            }
            let individual_author = document.createElement("li");
            individual_author.textContent=writer;
            click_authors.append(individual_author);
            x=1;
        })
    }

    if (image) {
        console.log(`Image: ${image}`);
        click_img.src=image;
    }else{
        click_img.src="https://static.metromedi.com/assets/p/Acitrom/noimage.png";
        click_img.height=198;
        click_img.width=129;
    }
    if (title) {
        console.log(`Title: ${title}`);
        click_title.textContent=title;
    }
    click_result.append(click_img);
    click_contents.append(click_title);
    click_contents.append(click_authors);
    click_contents.append(click_categories);
    click_contents.append(click_pages);
    click_contents.append(click_published);
    click_contents.append(click_publisher);
    click_contents.append(click_brief);
    click_result.append(click_contents);
    clickElement.append(click_result);
}
function handlesearch(){
    let x = event.preventDefault();
    let name=document.getElementById("search-word").value;
    console.log("input :",name);

    search(name);
}