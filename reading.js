
// პირველი ბლოკი - პროგრამა კრებს გვერდებს, ითვლის დღეებს, როცა 13-ზე მეტი გვერდი წაიკითხე,
// პოულობს საშუალოს.

//დღე	წასაკითხი გვერდები	ჯამი
//1	        11	              11
//2	        12	              23
//3	        13	              36
//4         0                 36
//5         14                50
//6         15                65
//7         16                81
// საშუალო 81/6

let dayCountMoreThan13Pages = 0;
let dayCount = 0;
let totalPages = 0;
let pagesPerDay = 11;

for (let i=0; i<7; i++){
    if(i === 3){
        continue;
    }
     if(pagesPerDay > 13 ){
        dayCountMoreThan13Pages++
    }
        totalPages +=pagesPerDay;
        pagesPerDay++
        dayCount++
   
}
let averagePages = totalPages / dayCount;

//მეორე ბლოკი რომელიც ითვლის 200 გვერდიანი წიგნის 
// წაკითხვისთვის საჭირო დღეების რაოდენობას

let readPages = 0;
let bookPages = 200;
let bookDays = 0;
let lastDayPages;

while (readPages < bookPages){
    if (bookPages - readPages < 15){
        lastDayPages = bookPages - readPages;
        readPages += lastDayPages
    } else {
        readPages +=15;
    } 

     bookDays ++;
}

//მესამე ბლოკი, ორივე შედეგის გამოტანა

console.log(`

            ===first block===
    days when I read more than 13 pages: ${dayCountMoreThan13Pages}
    days when I read at least one page: ${dayCount}
    total pages: ${totalPages}
    average pages per day: ${averagePages}
    ========================================
    `)
console.log(`
            ===second block===
    I read 200-page book in ${bookDays} days,
    last day I read ${lastDayPages} pages,
    total pages I read ${readPages}
    ========================================
    `)
