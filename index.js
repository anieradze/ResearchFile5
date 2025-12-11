console.log( 2 > 1 );  // true (correct)
console.log( 2 == 1 ); // false (wrong)
console.log( 2 != 1 ); // true (correct)

let result = 5 > 4; // assign the result of the comparison
console.log( result ); // true

console.log( 'Z' > 'A' ); // true
console.log( 'Glow' > 'Glee' ); // true
console.log( 'Bee' > 'Be' ); // true

console.log( '2' > 1 ); // true, string '2' becomes a number 2
console.log( '01' == 1 ); // true, string '01' becomes a number 1

console.log( true == 1 ); // true
console.log( false == 0 ); // true

let a = 0;
console.log( Boolean(a) ); // false

let b = "0";
console.log( Boolean(b) ); // true

console.log(a == b); // true!
console.log( 0 == false ); // true
console.log( '' == false ); // true
console.log( 0 === false ); // false
console.log( null === undefined ); // false
console.log( null == undefined ); // true


console.log( null > 0 );  // (1) false
console.log( null == 0 ); // (2) false
console.log( null >= 0 ); // (3) true
console.log( undefined > 0 ); // false (1)
console.log( undefined < 0 ); // false (2)
console.log( undefined == 0 ); // false (3)

console.log(5 > 4 )// true
console.log("apple" > "pineapple")// false
console.log("2" > "12")//true
console.log(undefined == null)// true
console.log(undefined === null)// false
console.log(null == "\n0\n")//false
console.log(null === +"\n0\n")// false


//if statement
let year = prompt('In which year was ECMAScript-2015 specification published?', '');
if (year == 2015){
    console.log( 'You are right!' );
}
if (year == 2015) {
    console.log( "That's correct!" );
    console.log( "You're so smart!" );
}

// if (0) { // 0 is falsy
// ...
// }

// if (1) { // 1 is truthy
// ...
// }

let year = prompt('In which year was the ECMAScript-2015 specification published?', '');

if (year == 2015) {
    console.log( 'You guessed it right!' );
} else {
    console.log( 'How can you be so wrong?' ); // any value except 2015
}

let year = prompt('In which year was the ECMAScript-2015 specification published?', '');

if (year < 2015) {
    console.log( 'Too early...' );
} else if (year > 2015) {
    console.log( 'Too late' );
} else {
    console.log( 'Exactly!' );
}

let accessAllowed;
let age = prompt('How old are you?', '');
if (age > 18) {
    accessAllowed = true;
} else {
    accessAllowed = false;
}
console.log(accessAllowed);

let age = prompt('age?', 18);
let message = (age < 3) ? 'Hi, baby!' :
    (age < 18) ? 'Hello!' :
        (age < 100) ? 'Greetings!' :
            'What an unusual age!';
console.log( message );

if ("0") {
    alert( 'Hello' );
}

let result = (a + b < 4) ? 'Below' : 'Over';

let message;

if (login == 'Employee') {
    message = 'Hello';
} else if (login == 'Director') {
    message = 'Greetings';
} else if (login == '') {
    message = 'No login';
} else {
    message = '';
}

result = a || b;

console.log( true || true );   // true
console.log( false || true );  // true
console.log( true || false );  // true
console.log( false || false ); // false

if (1 || 0) { // works just like if( true || false )
    console.log( 'truthy!' );
}

let hour = 12;
let isWeekend = true;

if (hour < 10 || hour > 18 || isWeekend) {
    console.log( 'The office is closed.' ); // it is the weekend
}

console.log( 1 || 0 ); // 1 (1 is truthy)
console.log( null || 1 ); // 1 (1 is the first truthy value)
console.log( null || 0 || 1 ); // 1 (the first truthy value)
console.log( undefined || null || 0 ); // 0 (all falsy, returns the last value)

let firstName = "";
let lastName = "";
let nickName = "SuperCoder";
console.log( firstName || lastName || nickName || "Anonymous"); // SuperCoder

console.log( true && true );   // true
console.log( false && true );  // false
console.log( true && false );  // false
console.log( false && false ); // false

let hour = 12;
let minute = 30;

if (hour == 12 && minute == 30) {
    console.log( 'The time is 12:30' );
}

if (1 && 0) { // evaluated as true && false
    console.log( "won't work, because the result is falsy" );
}

// if the first operand is truthy,
// AND returns the second operand:
console.log( 1 && 0 ); // 0
console.log( 1 && 5 ); // 5

// if the first operand is falsy,
// AND returns it. The second operand is ignored
console.log( null && 5 ); // null
console.log( 0 && "no matter what" ); // 0

console.log( null || 2 || undefined );
console.log( alert(1) || 2 || alert(3) );
console.log(1 && null && 2);
console.log( alert(1) && alert(2) );
console.log( null || 2 && 3 || 4 );
if (age >= 14 && age <= 90);