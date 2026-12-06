//חלק ב
const book={
    price:'69',
    pages:'400',
    author:'ester queen',
    title:'love'
};
console.log(`pages ${book.pages} title ${book.title}` );
book.inStock=true;
book.price=70;

const bookCard= b => {
    const card = `<div}">
        <h1>${b.title}</h1>
        <p>${b.author}</p>
        <p>${b.pages}  עמודים</p>
        <p>${b.price} ש"ח</p>
    </div>`;

    document.body.innerHTML += card;
};
bookCard(book);

const createBook=(title, author, pages, price = 50)=>{
    return({
        title,
        author,
        pages,
        price
    });
}
const book2=createBook('move','Dan',52,60);
bookCard(book2);
const discount=(b, percent)=>{
   return b*(100-percent)*100;
}